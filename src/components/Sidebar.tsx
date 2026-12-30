import React from 'react';
import { BookOpen, FlaskConical, GraduationCap, LayoutDashboard, X } from 'lucide-react';
import type { SubjectCatalogEntry } from '../data';
import type { StudyProgress, SubjectId } from '../types/syllabus';

interface SidebarProps {
  subjects: SubjectCatalogEntry[];
  activeId: SubjectId | 'dashboard';
  onSelect: (id: SubjectId | 'dashboard') => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  progress: StudyProgress;
}

export const Sidebar: React.FC<SidebarProps> = ({
  subjects,
  activeId,
  onSelect,
  mobileOpen,
  onCloseMobile,
  progress,
}) => {
  const theory = subjects.filter((s) => s.kind === 'theory');
  const practical = subjects.filter((s) => s.kind === 'practical');

  const handleNav = (id: SubjectId | 'dashboard') => {
    onSelect(id);
    onCloseMobile();
  };

  const renderLink = (s: SubjectCatalogEntry) => {
    const isActive = activeId === s.id;
    const total = s.items.length;
    const done = s.items.filter((it) => progress.revisedIds.includes(it.id)).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    return (
      <li key={s.id}>
        <button
          type="button"
          onClick={() => handleNav(s.id)}
          className="w-full text-left rounded-xl px-2.5 py-2 transition-colors cursor-pointer flex items-center gap-2.5 border"
          style={
            isActive
              ? {
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: s.accentColor,
                  color: 'var(--ink-primary)',
                }
              : {
                  backgroundColor: 'transparent',
                  borderColor: 'transparent',
                  color: 'var(--ink-secondary)',
                }
          }
        >
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold text-white"
            style={{ backgroundColor: s.accentColor }}
          >
            {s.order}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold truncate leading-tight" style={{ color: 'var(--ink-primary)' }}>
              {s.shortName}
            </div>
            <div className="flex items-center justify-between gap-1 text-[10px] text-muted mt-0.5">
              <span className="truncate">{s.vertical}</span>
              <span className="shrink-0 font-mono">
                {done}/{total}
              </span>
            </div>
            <div className="h-1 w-full rounded-full bg-subtle mt-1 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${pct}%`, backgroundColor: s.accentColor }}
              />
            </div>
          </div>
        </button>
      </li>
    );
  };

  const navContent = (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3.5 border-b border-subtle flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
            style={{ background: 'linear-gradient(135deg, #2563eb, #0d9488)' }}
          >
            <GraduationCap className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-primary leading-tight truncate">
              TYBSc IT Sem VI
            </div>
            <div className="text-[10px] font-semibold text-muted uppercase tracking-wider truncate">
              MU / GSCC • NEP 2020
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden rounded-lg p-1.5 text-muted hover:bg-subtle cursor-pointer"
          aria-label="Close navigation drawer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto thin-scroll p-3 space-y-5" aria-label="Subjects navigation">
        <button
          type="button"
          onClick={() => handleNav('dashboard')}
          className="w-full text-left rounded-xl px-3 py-2.5 flex items-center gap-2.5 text-sm font-bold cursor-pointer border transition-colors"
          style={
            activeId === 'dashboard'
              ? {
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }
              : {
                  backgroundColor: 'var(--surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }
          }
        >
          <LayoutDashboard className="w-4 h-4 shrink-0" />
          Dashboard (All 10)
        </button>

        <div>
          <div className="px-2 mb-1.5 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-muted">
            <BookOpen className="w-3.5 h-3.5" />
            Part A — Theory ({theory.length})
          </div>
          <ul className="list-none m-0 p-0 space-y-1">{theory.map(renderLink)}</ul>
        </div>

        <div>
          <div className="px-2 mb-1.5 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-muted">
            <FlaskConical className="w-3.5 h-3.5" />
            Part B — Practical ({practical.length})
          </div>
          <ul className="list-none m-0 p-0 space-y-1">{practical.map(renderLink)}</ul>
        </div>
      </nav>

      <div className="px-4 py-3 border-t border-subtle text-[10px] text-muted leading-snug">
        AY 2026–27 • Exact 10-Subject Syllabus Lock. Subjects lazy-load on demand for fast mobile startup.
      </div>
    </div>
  );

  return (
    <>
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-subtle bg-card">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px] border-0 cursor-pointer"
            onClick={onCloseMobile}
            aria-label="Dismiss menu backdrop"
          />
          <aside className="relative z-10 w-[84vw] max-w-[300px] h-full bg-card border-r border-strong shadow-2xl flex flex-col">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
