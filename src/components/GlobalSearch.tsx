import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, FlaskConical, Loader2, Search, Sigma, X } from 'lucide-react';
import { loadAllSubjects } from '../data';
import type { SubjectCatalogEntry } from '../data';
import type { AnySubject, SubjectId } from '../types/syllabus';

interface SearchResult {
  id: string;
  subjectId: SubjectId;
  subjectShort: string;
  category: 'Question' | 'Practical' | 'Cheat Sheet' | 'Table';
  title: string;
  snippet: string;
  targetAnchor?: string;
}

interface GlobalSearchProps {
  open: boolean;
  onClose: () => void;
  catalog: SubjectCatalogEntry[];
  onNavigate: (subjectId: SubjectId, anchorId?: string) => void;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({
  open,
  onClose,
  catalog,
  onNavigate,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [loadedSubjects, setLoadedSubjects] = useState<AnySubject[] | null>(null);
  const [loadingFull, setLoadingFull] = useState(false);

  // Sync native <dialog> open/close state and lazily pull full subjects index once opened
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        dialog.showModal();
        setTimeout(() => inputRef.current?.focus(), 20);
      }
      if (!loadedSubjects && !loadingFull) {
        setLoadingFull(true);
        loadAllSubjects()
          .then((list) => setLoadedSubjects(list))
          .finally(() => setLoadingFull(false));
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, loadedSubjects, loadingFull]);

  // Light-dismiss fallback for browsers without closedby support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => { pressedOutside = outside(e); };
    const onUp = (e: PointerEvent) => { if (pressedOutside && outside(e)) dialog.close(); };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  // Build search index from lightweight catalog immediately, upgrading once full chunks load
  const index = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];
    if (!loadedSubjects) {
      for (const s of catalog) {
        for (const it of s.items) {
          items.push({
            id: `${s.id}-${it.id}`,
            subjectId: s.id,
            subjectShort: s.shortName,
            category: s.kind === 'theory' ? 'Question' : 'Practical',
            title: it.title,
            snippet: `${s.name} • ${s.vertical}`,
            targetAnchor: it.id,
          });
        }
      }
      return items;
    }

    for (const s of loadedSubjects) {
      if (s.kind === 'theory') {
        for (const mod of s.modules) {
          for (const q of mod.questions) {
            items.push({
              id: `q-${q.id}`,
              subjectId: s.id,
              subjectShort: s.shortName,
              category: 'Question',
              title: q.question,
              snippet: `M${mod.moduleNumber} • ${q.subtopic} — ${q.definition}`,
              targetAnchor: q.id,
            });
          }
          for (const tbl of mod.tables) {
            items.push({
              id: `t-${tbl.id}`,
              subjectId: s.id,
              subjectShort: s.shortName,
              category: 'Table',
              title: tbl.title,
              snippet: `M${mod.moduleNumber} • Compare ${tbl.leftHeader} vs ${tbl.rightHeader}${tbl.thirdHeader ? ` vs ${tbl.thirdHeader}` : ''}`,
              targetAnchor: `tbl-${tbl.id}`,
            });
          }
        }
      } else {
        for (const mod of s.modules) {
          for (const item of mod.items) {
            items.push({
              id: `p-${item.id}`,
              subjectId: s.id,
              subjectShort: s.shortName,
              category: 'Practical',
              title: `Lab ${item.syllabusNumber || item.number}: ${item.title}`,
              snippet: `M${mod.moduleNumber} • ${item.aim}`,
              targetAnchor: item.id,
            });
          }
        }
      }
      for (const cs of s.cheatSheet) {
        items.push({
          id: `cs-${s.id}-${cs.term}`,
          subjectId: s.id,
          subjectShort: s.shortName,
          category: 'Cheat Sheet',
          title: cs.term,
          snippet: cs.definition,
          targetAnchor: 'cheatsheet-section',
        });
      }
    }
    return items;
  }, [catalog, loadedSubjects]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return index.slice(0, 12);
    const terms = trimmed.split(/\s+/).filter(Boolean);
    return index
      .filter((item) => {
        const hay = `${item.subjectShort} ${item.category} ${item.title} ${item.snippet}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 30);
  }, [index, query]);

  const handleSelect = (res: SearchResult) => {
    onNavigate(res.subjectId, res.targetAnchor);
    setQuery('');
    dialogRef.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby="global-search-title"
      onClose={onClose}
      className="no-print m-auto mt-[8vh] w-[min(94vw,680px)] rounded-2xl border border-strong bg-card p-0 shadow-2xl text-primary"
    >
      <div className="flex items-center gap-3 px-4 py-3 border-b border-subtle">
        <Search className="w-5 h-5 text-muted shrink-0" />
        <h1 id="global-search-title" className="sr-only">
          Search across all 10 Sem VI subjects
        </h1>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions, CLI commands, formulas, topics (e.g. COCOMO, ZPF, Runge-Kutta, Deonar)..."
          className="flex-1 bg-transparent border-0 outline-none text-sm sm:text-base text-primary placeholder:text-muted"
          autoFocus
        />
        {loadingFull && <Loader2 className="w-4 h-4 animate-spin text-muted shrink-0" />}
        <button
          type="button"
          onClick={() => {
            dialogRef.current?.close();
            onClose();
          }}
          className="rounded-lg p-1.5 text-muted hover:bg-subtle cursor-pointer"
          aria-label="Close search"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto thin-scroll p-2">
        {results.length === 0 ? (
          <div className="py-10 text-center text-sm text-muted">
            No matches for &ldquo;{query}&rdquo;. Try keywords like <strong className="text-primary">NPV</strong>,{' '}
            <strong className="text-primary">RBAC</strong>, <strong className="text-primary">OSPF</strong>,{' '}
            <strong className="text-primary">CloudSim</strong>, or <strong className="text-primary">QGIS</strong>.
          </div>
        ) : (
          <ul className="list-none m-0 p-0 space-y-1">
            {results.map((res) => (
              <li key={res.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(res)}
                  className="w-full text-left rounded-xl px-3 py-2.5 hover:bg-subtle transition-colors cursor-pointer flex items-start gap-3"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-subtle text-secondary">
                    {res.category === 'Practical' ? (
                      <FlaskConical className="w-4 h-4" />
                    ) : res.category === 'Cheat Sheet' ? (
                      <Sigma className="w-4 h-4" />
                    ) : (
                      <BookOpen className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase accent-chip border">
                        {res.subjectShort}
                      </span>
                      <span className="text-[11px] font-semibold text-muted">{res.category}</span>
                    </div>
                    <div className="text-sm font-bold text-primary truncate">{res.title}</div>
                    <div className="text-xs text-muted line-clamp-1">{res.snippet}</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="px-4 py-2 border-t border-subtle bg-subtle/50 text-[11px] text-muted flex items-center justify-between">
        <span>
          {loadingFull
            ? 'Loading full definitions, tables & cheat sheets...'
            : `Showing ${results.length} results across all 10 Sem VI subjects`}
        </span>
        <span>Press Esc to close</span>
      </div>
    </dialog>
  );
};
