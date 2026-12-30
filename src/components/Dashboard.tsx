import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { SubjectCatalogEntry } from '../data';
import type { StudyProgress, SubjectId } from '../types/syllabus';

interface DashboardProps {
  subjects: SubjectCatalogEntry[];
  progress: StudyProgress;
  onSelectSubject: (id: SubjectId, anchorId?: string) => void;
  onOpenSearch: () => void;
}

type DashFilter = 'all' | 'theory' | 'practical' | 'bookmarked';

function getSubjectStats(subject: SubjectCatalogEntry, progress: StudyProgress) {
  const revisedCount = subject.items.filter((it) => progress.revisedIds.includes(it.id)).length;
  const bookmarkedCount = subject.items.filter((it) => progress.bookmarkedIds.includes(it.id)).length;
  const totalItems = subject.items.length;
  const pct = totalItems > 0 ? Math.round((revisedCount / totalItems) * 100) : 0;
  const quizRecord = progress.quizScores[subject.id];

  return { totalItems, revisedCount, bookmarkedCount, pct, quizRecord };
}

export const Dashboard: React.FC<DashboardProps> = ({
  subjects,
  progress,
  onSelectSubject,
  onOpenSearch,
}) => {
  const [filter, setFilter] = useState<DashFilter>('all');

  const totals = useMemo(() => {
    let totalItems = 0;
    let revisedItems = 0;
    let totalMcqs = 0;
    for (const s of subjects) {
      const st = getSubjectStats(s, progress);
      totalItems += st.totalItems;
      revisedItems += st.revisedCount;
      totalMcqs += s.quizCount;
    }
    const quizzesDone = Object.keys(progress.quizScores).length;
    return {
      totalItems,
      revisedItems,
      pct: totalItems > 0 ? Math.round((revisedItems / totalItems) * 100) : 0,
      totalMcqs,
      quizzesDone,
      bookmarks: progress.bookmarkedIds.length,
    };
  }, [subjects, progress]);

  const filteredSubjects = useMemo(() => {
    if (filter === 'theory') return subjects.filter((s) => s.kind === 'theory');
    if (filter === 'practical') return subjects.filter((s) => s.kind === 'practical');
    if (filter === 'bookmarked') {
      return subjects.filter((s) => getSubjectStats(s, progress).bookmarkedCount > 0);
    }
    return subjects;
  }, [filter, subjects, progress]);

  const bookmarkedEntries = useMemo(() => {
    const out: { subjectId: SubjectId; subjectShort: string; accent: string; itemId: string; title: string }[] = [];
    for (const s of subjects) {
      for (const it of s.items) {
        if (progress.bookmarkedIds.includes(it.id)) {
          out.push({
            subjectId: s.id,
            subjectShort: s.shortName,
            accent: s.accentColor,
            itemId: it.id,
            title: it.title,
          });
        }
      }
    }
    return out;
  }, [subjects, progress.bookmarkedIds]);

  return (
    <div className="space-y-6">
      <section
        className="rounded-3xl border border-subtle p-5 sm:p-8 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 58%, #0f766e 100%)' }}
      >
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide mb-3 backdrop-blur-xs">
            <GraduationCap className="w-4 h-4" />
            University of Mumbai / GSCC (Autonomous) • NEP 2020
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight m-0">
            TYBSc IT Semester VI Exam Prep Hub
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-2.5 mb-5 leading-relaxed">
            Academic Year 2026–27 • Strictly locked to your exact <strong>10 subjects</strong> (6 Theory + 4 Practical). Mobile-first lazy-loaded chunks, KaTeX numericals, exact Cisco Packet Tracer CLI labs, randomized Fisher-Yates quizzes, and one-click A4 PDF export.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-900 cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <Search className="w-4 h-4" />
              Quick Search (Ctrl+K)
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2.5 text-xs font-semibold text-white">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              Strict 10-Subject Syllabus Lock
            </span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Study statistics">
        <div className="rounded-2xl border border-subtle bg-card p-4 shadow-xs">
          <div className="text-xs font-semibold text-muted uppercase tracking-wide">Overall Progress</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-primary mt-1">{totals.pct}%</div>
          <div className="text-xs text-secondary mt-0.5">
            {totals.revisedItems} of {totals.totalItems} topics revised
          </div>
          <div className="h-1.5 w-full rounded-full bg-subtle mt-2 overflow-hidden">
            <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${totals.pct}%` }} />
          </div>
        </div>

        <div className="rounded-2xl border border-subtle bg-card p-4 shadow-xs">
          <div className="text-xs font-semibold text-muted uppercase tracking-wide">Exact Subjects</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-primary mt-1">10</div>
          <div className="text-xs text-secondary mt-0.5">6 Theory • 4 Practical (20 Cr)</div>
        </div>

        <div className="rounded-2xl border border-subtle bg-card p-4 shadow-xs">
          <div className="text-xs font-semibold text-muted uppercase tracking-wide">Quiz Bank</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-primary mt-1">{totals.totalMcqs}</div>
          <div className="text-xs text-secondary mt-0.5">
            {totals.quizzesDone}/10 subjects attempted
          </div>
        </div>

        <div className="rounded-2xl border border-subtle bg-card p-4 shadow-xs">
          <div className="text-xs font-semibold text-muted uppercase tracking-wide">Saved Bookmarks</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-primary mt-1">{totals.bookmarks}</div>
          <div className="text-xs text-secondary mt-0.5">Quick revision list</div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {([
            { id: 'all', label: 'All Subjects (10)' },
            { id: 'theory', label: 'Part A: Theory (6)' },
            { id: 'practical', label: 'Part B: Practical (4)' },
            { id: 'bookmarked', label: `Bookmarked (${totals.bookmarks})` },
          ] as { id: DashFilter; label: string }[]).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className="rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
                style={
                  active
                    ? { backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', color: '#ffffff' }
                    : { backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredSubjects.length === 0 ? (
        <div className="rounded-2xl border border-subtle bg-card p-10 text-center text-muted text-sm">
          No bookmarked questions yet. Open any subject and tap <strong>Save</strong> on tricky questions to pin them here.
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" aria-label="Subject cards">
          {filteredSubjects.map((s) => {
            const st = getSubjectStats(s, progress);
            return (
              <article
                key={s.id}
                className="group rounded-2xl border border-subtle bg-card p-5 shadow-xs hover:border-strong transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white"
                        style={{ backgroundColor: s.accentColor }}
                      >
                        {s.order}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                          {s.kind === 'theory' ? <BookOpen className="w-3.5 h-3.5" /> : <FlaskConical className="w-3.5 h-3.5" />}
                          <span>{s.kind}</span>
                          <span>•</span>
                          <span>{s.credits} Cr</span>
                        </div>
                        <h2 className="text-base font-extrabold text-primary m-0 leading-snug">{s.shortName}</h2>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-subtle bg-subtle px-2.5 py-0.5 text-[11px] font-bold text-secondary">
                      {s.totalMarks}M
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-primary m-0 mb-1 leading-snug">{s.name}</p>
                  <p className="text-xs text-muted m-0 mb-3 leading-relaxed">{s.summary}</p>

                  <div className="rounded-xl bg-subtle/70 border border-subtle px-3 py-2 text-[11px] text-secondary mb-3 leading-relaxed">
                    <strong className="text-primary">{s.examDuration}: </strong>
                    {s.paperPattern}
                  </div>
                </div>

                <div>
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-muted mb-1">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" style={{ color: st.revisedCount > 0 ? '#10b981' : 'var(--ink-muted)' }} />
                        {st.revisedCount}/{st.totalItems} {s.kind === 'theory' ? 'answers' : 'labs'} revised
                      </span>
                      <span className="font-mono font-bold text-primary">{st.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-subtle overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${st.pct}%`, backgroundColor: s.accentColor }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-subtle">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-muted">
                      {st.quizRecord ? (
                        <span
                          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 border"
                          style={{ backgroundColor: 'var(--ok-bg)', borderColor: 'var(--ok-border)', color: 'var(--ok-ink)' }}
                        >
                          <Award className="w-3 h-3" />
                          Quiz {st.quizRecord.bestPercent}%
                        </span>
                      ) : (
                        <span>{s.quizCount} MCQs</span>
                      )}
                      {st.bookmarkedCount > 0 && (
                        <span
                          className="inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 border"
                          style={{ backgroundColor: 'var(--warn-bg)', borderColor: 'var(--warn-border)', color: 'var(--warn-ink)' }}
                        >
                          <Bookmark className="w-3 h-3" fill="currentColor" />
                          {st.bookmarkedCount}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectSubject(s.id)}
                      className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold text-white cursor-pointer transition-opacity hover:opacity-90"
                      style={{ backgroundColor: s.accentColor }}
                    >
                      Open Notes
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {bookmarkedEntries.length > 0 && (
        <section className="rounded-2xl border border-subtle bg-card p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Bookmark className="w-4 h-4" style={{ color: 'var(--warn-ink)' }} fill="currentColor" />
            <h2 className="text-base font-extrabold text-primary m-0">
              Your Saved Bookmarks ({bookmarkedEntries.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {bookmarkedEntries.map((entry) => (
              <button
                key={entry.itemId}
                type="button"
                onClick={() => onSelectSubject(entry.subjectId, entry.itemId)}
                className="text-left rounded-xl border border-subtle bg-subtle/40 hover:bg-subtle px-3 py-2 flex items-center gap-2.5 cursor-pointer transition-colors"
              >
                <span className="shrink-0 rounded px-2 py-0.5 text-[10px] font-bold text-white" style={{ backgroundColor: entry.accent }}>
                  {entry.subjectShort}
                </span>
                <span className="text-xs font-semibold text-primary truncate">{entry.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-subtle bg-card p-5 shadow-xs">
        <h2 className="text-base font-extrabold text-primary m-0 mb-1">
          University of Mumbai / GSCC NEP 2020 Grading Reference
        </h2>
        <p className="text-xs text-muted m-0 mb-3">
          From official syllabus handbook: Internal Continuous Assessment 40% (20 Marks) + Semester End Examination 60% (30 Marks) = 50 Marks per 2-Credit Course.
        </p>
        <div tabIndex={0} role="region" aria-label="Grading scale table" className="table-wrapper thin-scroll">
          <table className="responsive-study-table min-w-[480px] text-xs">
            <thead>
              <tr className="bg-subtle text-left uppercase tracking-wider text-secondary">
                <th className="px-3 py-2 border-b border-strong">SGPA / CGPA</th>
                <th className="px-3 py-2 border-b border-strong">% of Marks</th>
                <th className="px-3 py-2 border-b border-strong">Letter Grade</th>
                <th className="px-3 py-2 border-b border-strong">Grade Point</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['9.00 – 10.00', '90.0 – 100%', 'O (Outstanding)', '10'],
                ['8.00 – < 9.00', '80.0 – < 90.0%', 'A+ (Excellent)', '9'],
                ['7.00 – < 8.00', '70.0 – < 80.0%', 'A (Very Good)', '8'],
                ['6.00 – < 7.00', '60.0 – < 70.0%', 'B+ (Good)', '7'],
                ['5.50 – < 6.00', '55.0 – < 60.0%', 'B (Above Average)', '6'],
                ['5.00 – < 5.50', '50.0 – < 55.0%', 'C (Average)', '5'],
                ['4.00 – < 5.00', '40.0 – < 50.0%', 'P (Pass)', '4'],
                ['Below 4.00', 'Below 40.0%', 'F (Fail)', '0'],
              ].map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-card' : 'bg-subtle/35'}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-1.5 border-b border-subtle font-medium text-secondary">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
