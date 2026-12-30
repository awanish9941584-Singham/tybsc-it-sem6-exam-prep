import { useCallback, useEffect, useState } from 'react';
import { Loader2, Menu, Moon, Search, Sun, Type } from 'lucide-react';
import { getCachedSubject, loadSubject, subjectCatalog } from './data';
import type { AnySubject, FontSizeOption, PrintScope, StudyProgress, SubjectId } from './types/syllabus';
import { loadFontSize, loadProgress, loadTheme, saveFontSize, saveProgress, saveTheme } from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { SubjectPage } from './components/SubjectPage';
import { PracticalPage } from './components/PracticalPage';
import { GlobalSearch } from './components/GlobalSearch';

const FONT_SIZES: FontSizeOption[] = [14, 16, 18, 20];

function getResolvedColorScheme(): 'light' | 'dark' {
  const meta = document.querySelector('meta[name="color-scheme"]')?.getAttribute('content');
  if (meta === 'light' || meta === 'dark') return meta;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [activeId, setActiveId] = useState<SubjectId | 'dashboard'>('dashboard');
  const [activeSubject, setActiveSubject] = useState<AnySubject | null>(null);
  const [loadingSubject, setLoadingSubject] = useState(false);
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());
  const [fontSize, setFontSize] = useState<FontSizeOption>(() => loadFontSize());
  const [renderedTheme, setRenderedTheme] = useState<'light' | 'dark'>(() => getResolvedColorScheme());

  useEffect(() => {
    document.documentElement.style.setProperty('--study-font-size', `${fontSize}px`);
    saveFontSize(fontSize);
  }, [fontSize]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Dynamically load active subject chunk when selected
  useEffect(() => {
    if (activeId === 'dashboard') {
      setActiveSubject(null);
      setLoadingSubject(false);
      return;
    }

    const cached = getCachedSubject(activeId);
    if (cached) {
      setActiveSubject(cached);
      setLoadingSubject(false);
      return;
    }

    let cancelled = false;
    setLoadingSubject(true);
    setActiveSubject(null);
    loadSubject(activeId)
      .then((sub) => {
        if (!cancelled) {
          setActiveSubject(sub);
          setLoadingSubject(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadingSubject(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeId]);

  // Scroll to target anchor once lazy subject finishes mounting
  useEffect(() => {
    if (!activeSubject || loadingSubject) return;
    if (pendingAnchor) {
      const target = pendingAnchor;
      setPendingAnchor(null);
      setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    }
  }, [activeSubject, loadingSubject, pendingAnchor]);

  // OS theme changes & cross-tab storage sync
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setRenderedTheme(getResolvedColorScheme());
    mq.addEventListener('change', sync);
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'tybsc_it_sem6_theme_v1') {
        const saved = loadTheme();
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute('content', saved ?? 'light dark');
        sync();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      mq.removeEventListener('change', sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleToggleTheme = () => {
    const current = getResolvedColorScheme();
    const target: 'light' | 'dark' = current === 'dark' ? 'light' : 'dark';
    const meta = document.querySelector('meta[name="color-scheme"]');
    const systemPref: 'light' | 'dark' = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

    if (target === systemPref) {
      try {
        localStorage.removeItem('tybsc_it_sem6_theme_v1');
      } catch {
        // Ignore storage error
      }
      if (meta) meta.setAttribute('content', 'light dark');
    } else {
      saveTheme(target);
      if (meta) meta.setAttribute('content', target);
    }
    setRenderedTheme(target);
  };

  const handleNavigate = useCallback((id: SubjectId | 'dashboard', anchorId?: string) => {
    setActiveId(id);
    if (anchorId) {
      setPendingAnchor(anchorId);
    } else {
      setPendingAnchor(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleRevised = useCallback((itemId: string) => {
    setProgress((prev) => {
      const exists = prev.revisedIds.includes(itemId);
      return {
        ...prev,
        revisedIds: exists
          ? prev.revisedIds.filter((id) => id !== itemId)
          : [...prev.revisedIds, itemId],
      };
    });
  }, []);

  const handleToggleBookmark = useCallback((itemId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedIds.includes(itemId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== itemId)
          : [...prev.bookmarkedIds, itemId],
      };
    });
  }, []);

  const handleSaveQuizScore = useCallback((subjectId: string, score: number, total: number) => {
    const percent = Math.round((score / Math.max(1, total)) * 100);
    setProgress((prev) => {
      const existing = prev.quizScores[subjectId];
      const isBetter = !existing || percent >= existing.bestPercent;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [subjectId]: {
            bestPercent: isBetter ? percent : existing.bestPercent,
            bestScore: isBetter ? score : existing.bestScore,
            total: isBetter ? total : existing.total,
            attempts: (existing?.attempts ?? 0) + 1,
            lastDate: new Date().toISOString().slice(0, 10),
          },
        },
      };
    });
  }, []);

  const handlePrint = useCallback((scope: PrintScope) => {
    document.body.setAttribute('data-print-scope', scope);
    setTimeout(() => {
      window.print();
      setTimeout(() => {
        document.body.removeAttribute('data-print-scope');
      }, 400);
    }, 80);
  }, []);

  const activeCatalogMeta = activeId === 'dashboard' ? null : subjectCatalog.find((s) => s.id === activeId) ?? null;

  return (
    <div className="min-h-screen flex bg-page text-primary">
      <Sidebar
        subjects={subjectCatalog}
        activeId={activeId}
        onSelect={(id) => handleNavigate(id)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        progress={progress}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="no-print sticky top-0 z-30 border-b border-subtle bg-header backdrop-blur-md px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden rounded-lg border border-subtle bg-card p-2 text-primary cursor-pointer hover:border-strong"
              aria-label="Open subjects menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="text-left bg-transparent border-0 p-0 cursor-pointer min-w-0"
            >
              <div className="text-sm sm:text-base font-extrabold text-primary truncate leading-tight">
                {activeCatalogMeta ? activeCatalogMeta.shortName : 'TYBSc IT Sem VI'}
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold text-muted truncate">
                {activeCatalogMeta
                  ? `${activeCatalogMeta.name} • ${activeCatalogMeta.credits} Cr`
                  : 'MU / GSCC Autonomous • 10 Subjects'}
              </div>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-card px-2.5 py-1.5 text-xs font-semibold text-secondary hover:border-strong cursor-pointer transition-colors"
              aria-label="Search all subjects"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden md:inline rounded bg-subtle px-1 py-0.5 text-[10px] font-mono text-muted">
                Ctrl+K
              </kbd>
            </button>

            <div
              className="hidden sm:flex items-center rounded-lg border border-subtle bg-card p-0.5"
              role="group"
              aria-label="Reading font size"
            >
              <Type className="w-3.5 h-3.5 text-muted mx-1.5 shrink-0" />
              {FONT_SIZES.map((sz) => {
                const active = fontSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontSize(sz)}
                    className="rounded-md px-1.5 py-1 text-[11px] font-bold cursor-pointer transition-colors"
                    style={
                      active
                        ? { backgroundColor: 'var(--accent)', color: '#ffffff' }
                        : { backgroundColor: 'transparent', color: 'var(--ink-secondary)' }
                    }
                    aria-pressed={active}
                    title={`Set reading font size to ${sz}px`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                const idx = FONT_SIZES.indexOf(fontSize);
                setFontSize(FONT_SIZES[(idx + 1) % FONT_SIZES.length]);
              }}
              className="sm:hidden inline-flex items-center gap-1 rounded-lg border border-subtle bg-card px-2 py-1.5 text-[11px] font-bold text-primary cursor-pointer"
              aria-label="Cycle reading font size"
            >
              <Type className="w-3.5 h-3.5" />
              {fontSize}
            </button>

            <button
              type="button"
              onClick={handleToggleTheme}
              className="inline-flex items-center justify-center rounded-lg border border-subtle bg-card p-2 text-primary hover:border-strong cursor-pointer transition-colors"
              aria-label={renderedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={renderedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {renderedTheme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="study-main-container flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 py-5 sm:py-7">
          {activeId === 'dashboard' ? (
            <Dashboard
              subjects={subjectCatalog}
              progress={progress}
              onSelectSubject={(id, anchor) => handleNavigate(id, anchor)}
              onOpenSearch={() => setSearchOpen(true)}
            />
          ) : loadingSubject || !activeSubject ? (
            <div className="rounded-3xl border border-subtle bg-card p-10 text-center flex flex-col items-center justify-center gap-3 shadow-xs">
              <Loader2 className="w-8 h-8 animate-spin" style={{ color: activeCatalogMeta?.accentColor || 'var(--accent)' }} />
              <div className="text-base font-extrabold text-primary">
                Loading {activeCatalogMeta?.name || 'subject'}...
              </div>
              <div className="text-xs text-muted">
                Fetching lazy-loaded module notes, diagrams, and quiz bank
              </div>
            </div>
          ) : activeSubject.kind === 'theory' ? (
            <SubjectPage
              key={activeSubject.id}
              subject={activeSubject}
              progress={progress}
              onBack={() => handleNavigate('dashboard')}
              onToggleRevised={handleToggleRevised}
              onToggleBookmark={handleToggleBookmark}
              onSaveQuizScore={handleSaveQuizScore}
              onPrint={handlePrint}
            />
          ) : (
            <PracticalPage
              key={activeSubject.id}
              subject={activeSubject}
              progress={progress}
              onBack={() => handleNavigate('dashboard')}
              onToggleRevised={handleToggleRevised}
              onToggleBookmark={handleToggleBookmark}
              onSaveQuizScore={handleSaveQuizScore}
              onPrint={handlePrint}
            />
          )}
        </main>

        <footer className="no-print border-t border-subtle bg-card px-4 sm:px-6 py-4 text-center text-xs text-muted">
          TYBSc IT Semester VI (AY 2026–27) • University of Mumbai / Ghanshyamdas Saraf College (Autonomous) NEP 2020 • Exact 10-Subject Syllabus Edition
        </footer>
      </div>

      <GlobalSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        catalog={subjectCatalog}
        onNavigate={(id, anchor) => handleNavigate(id, anchor)}
      />
    </div>
  );
}
