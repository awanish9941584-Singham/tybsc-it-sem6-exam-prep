import React from 'react';
import { ArrowLeft, BookOpen, CheckSquare, ListChecks, Sigma, Table2 } from 'lucide-react';
import type { PrintScope, StudyProgress, TheorySubject } from '../types/syllabus';
import { AnswerCard } from './AnswerCard';
import { ComparisonTable } from './ComparisonTable';
import { FormulaBox } from './FormulaBox';
import { MathText } from './MathText';
import { PrintControls } from './PrintControls';
import { QuizEngine } from './QuizEngine';
import { SvgDiagram } from './SvgDiagram';

interface SubjectPageProps {
  subject: TheorySubject;
  progress: StudyProgress;
  onBack: () => void;
  onToggleRevised: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onSaveQuizScore: (subjectId: string, score: number, total: number) => void;
  onPrint: (scope: PrintScope) => void;
}

export const SubjectPage: React.FC<SubjectPageProps> = ({
  subject,
  progress,
  onBack,
  onToggleRevised,
  onToggleBookmark,
  onSaveQuizScore,
  onPrint,
}) => {
  const allQuestionIds = subject.modules.flatMap((m) => m.questions.map((q) => q.id));
  const revisedCount = allQuestionIds.filter((id) => progress.revisedIds.includes(id)).length;
  const pct = allQuestionIds.length > 0 ? Math.round((revisedCount / allQuestionIds.length) * 100) : 0;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6 study-content">
      {/* Print-only formal academic header */}
      <div className="print-only border-b-2 border-slate-900 pb-3 mb-4">
        <div className="text-[9pt] uppercase tracking-widest text-slate-600 font-bold">
          University of Mumbai / Ghanshyamdas Saraf College (Autonomous) • TYBSc IT Sem VI (NEP 2020) • AY 2026–27
        </div>
        <h1 className="m-0 mt-1 text-xl font-extrabold text-slate-900">
          {subject.name} ({subject.shortName})
        </h1>
        <div className="text-[9pt] text-slate-700 mt-1">
          {subject.vertical} Theory • {subject.credits} Credits ({subject.hours} hrs) • {subject.totalMarks} Marks ({subject.internalMarks} Int + {subject.externalMarks} Ext, {subject.examDuration}) • {subject.paperPattern}
        </div>
      </div>

      {/* Interactive Header */}
      <section className="no-print rounded-3xl border border-subtle bg-card p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-subtle px-3 py-1.5 text-xs font-bold text-primary hover:border-strong cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Subjects
          </button>
          <span className="rounded-full border border-subtle bg-subtle px-3 py-1 text-xs font-bold text-secondary">
            {subject.vertical} • {subject.credits} Credits • {subject.totalMarks} Marks
          </span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-primary m-0 leading-tight">
            {subject.name}{' '}
            <span className="text-muted font-bold">({subject.shortName})</span>
          </h1>
          <p className="text-sm text-secondary mt-1.5 mb-0 leading-relaxed">
            {subject.summary}
          </p>
        </div>

        {/* Paper pattern banner */}
        <div
          className="rounded-xl border px-4 py-3 text-xs sm:text-sm leading-relaxed"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'color-mix(in srgb, var(--accent) 30%, transparent)',
            color: 'var(--ink-primary)',
          }}
        >
          <strong style={{ color: subject.accentColor }}>Exam Pattern ({subject.examDuration}): </strong>
          {subject.paperPattern}
          {subject.courseCodeNote && (
            <span className="block text-xs text-muted mt-1">{subject.courseCodeNote}</span>
          )}
        </div>

        {/* Progress + Print Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-[220px]">
            <CheckSquare className="w-4 h-4 shrink-0" style={{ color: subject.accentColor }} />
            <div className="flex-1">
              <div className="flex justify-between text-xs font-semibold text-secondary mb-1">
                <span>Revision Progress</span>
                <span className="font-mono font-bold text-primary">
                  {revisedCount}/{allQuestionIds.length} ({pct}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-subtle overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: subject.accentColor }}
                />
              </div>
            </div>
          </div>
          <PrintControls onPrint={onPrint} subjectShortName={subject.shortName} />
        </div>

        {/* Quick jump tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-subtle">
          <button
            type="button"
            onClick={() => scrollTo('module-1')}
            className="rounded-lg border border-subtle bg-subtle px-3 py-1.5 text-xs font-bold text-primary hover:border-strong cursor-pointer"
          >
            Module 1 ({subject.modules[0].questions.length} Qs)
          </button>
          <button
            type="button"
            onClick={() => scrollTo('module-2')}
            className="rounded-lg border border-subtle bg-subtle px-3 py-1.5 text-xs font-bold text-primary hover:border-strong cursor-pointer"
          >
            Module 2 ({subject.modules[1].questions.length} Qs)
          </button>
          <button
            type="button"
            onClick={() => scrollTo('cheatsheet-section')}
            className="rounded-lg border border-subtle bg-subtle px-3 py-1.5 text-xs font-bold text-primary hover:border-strong cursor-pointer"
          >
            Cheat Sheet ({subject.cheatSheet.length})
          </button>
          <button
            type="button"
            onClick={() => scrollTo('quiz-section')}
            className="rounded-lg px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            style={{ backgroundColor: subject.accentColor }}
          >
            Take Quiz ({subject.quiz.length} MCQs)
          </button>
        </div>
      </section>

      {/* Modules 1 & 2 */}
      {subject.modules.map((mod) => {
        const modClass = mod.moduleNumber === 1 ? 'print-mod1' : 'print-mod2 print-page-break-before';
        const diagMap = new Map(mod.diagrams.map((d) => [d.id, d]));
        // Track diagrams already embedded inline in questions so we don't duplicate them needlessly
        const embeddedDiagramIds = new Set(mod.questions.map((q) => q.diagramId).filter(Boolean));
        const standaloneDiagrams = mod.diagrams.filter((d) => !embeddedDiagramIds.has(d.id));

        return (
          <section key={mod.moduleNumber} id={`module-${mod.moduleNumber}`} className={`${modClass} space-y-5 scroll-mt-24`}>
            {/* Module Title Card */}
            <div className="print-card rounded-2xl border border-subtle bg-card p-4 sm:p-5 border-l-4" style={{ borderLeftColor: subject.accentColor }}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider" style={{ color: subject.accentColor }}>
                  <BookOpen className="w-4 h-4" />
                  Module {mod.moduleNumber}
                  {mod.hours && <span className="text-muted">• {mod.hours}</span>}
                </div>
                <span className="rounded-full bg-subtle px-2.5 py-0.5 text-[11px] font-bold text-secondary">
                  {mod.questions.length} Questions • {mod.tables.length} Tables • {mod.diagrams.length} Diagrams
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-primary m-0 mb-3">
                {mod.title}
              </h2>
              <div className="rounded-xl bg-subtle/60 border border-subtle p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted mb-1.5">
                  <ListChecks className="w-3.5 h-3.5" />
                  Syllabus Subtopics Covered (100% Locked)
                </div>
                <ul className="m-0 pl-4 space-y-1 text-xs sm:text-sm text-secondary">
                  {mod.syllabusTopics.map((topic, idx) => (
                    <li key={idx}>{topic}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Questions */}
            <div className="space-y-4">
              {mod.questions.map((q) => {
                const diag = q.diagramId ? diagMap.get(q.diagramId) : undefined;
                return (
                  <AnswerCard
                    key={q.id}
                    q={q}
                    moduleNumber={mod.moduleNumber}
                    subjectAccent={subject.accentColor}
                    isRevised={progress.revisedIds.includes(q.id)}
                    isBookmarked={progress.bookmarkedIds.includes(q.id)}
                    onToggleRevised={onToggleRevised}
                    onToggleBookmark={onToggleBookmark}
                    diagramTitle={diag?.title}
                    diagramCaption={diag?.caption}
                  />
                );
              })}
            </div>

            {/* Standalone SVG Diagrams for this Module */}
            {standaloneDiagrams.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-base sm:text-lg font-extrabold text-primary m-0 pt-2">
                  Module {mod.moduleNumber} — Architecture &amp; Concept Diagrams
                </h3>
                {standaloneDiagrams.map((d) => (
                  <SvgDiagram key={d.id} id={d.id} title={d.title} caption={d.caption} />
                ))}
              </div>
            )}

            {/* Comparison Tables for this Module */}
            {mod.tables.length > 0 && (
              <div className="space-y-4 print-page-break-before">
                <div className="flex items-center gap-2 pt-2">
                  <Table2 className="w-5 h-5" style={{ color: subject.accentColor }} />
                  <h3 className="text-base sm:text-lg font-extrabold text-primary m-0">
                    Module {mod.moduleNumber} — Comparison Tables (&ldquo;Distinguish Between&rdquo;)
                  </h3>
                </div>
                {mod.tables.map((tbl) => (
                  <ComparisonTable key={tbl.id} table={tbl} />
                ))}
              </div>
            )}
          </section>
        );
      })}

      {/* Cheat Sheet */}
      <section id="cheatsheet-section" className="print-cheatsheet print-page-break-before space-y-4 scroll-mt-24">
        <div className="print-card rounded-2xl border border-subtle bg-card p-5 border-l-4" style={{ borderLeftColor: subject.accentColor }}>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider mb-1" style={{ color: subject.accentColor }}>
            <Sigma className="w-4 h-4" />
            Last-Minute Revision Sheet
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-primary m-0">
            {subject.shortName} — 2-Mark Definitions &amp; Formula Cheat Sheet
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {subject.cheatSheet.map((item, idx) => (
            <div
              key={idx}
              className="cheatsheet-item rounded-xl border border-subtle bg-card p-4 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="text-sm sm:text-base font-extrabold text-primary m-0">
                  {item.term}
                </h3>
                {item.category && (
                  <span className="shrink-0 rounded-full bg-subtle px-2 py-0.5 text-[10px] font-bold text-muted uppercase">
                    {item.category}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-secondary m-0 leading-relaxed">
                <MathText text={item.definition} />
              </p>
              {item.formulaLatex && (
                <FormulaBox formula={{ latex: item.formulaLatex, label: 'Key Formula' }} />
              )}
            </div>
          ))}
        </div>

        {subject.textbooks.length > 0 && (
          <div className="print-card rounded-xl border border-subtle bg-subtle/50 p-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted m-0 mb-2">
              Official Prescribed Textbooks &amp; References
            </h3>
            <ul className="m-0 pl-4 space-y-1 text-xs text-secondary">
              {subject.textbooks.map((tb, idx) => (
                <li key={idx}>{tb}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Interactive Randomized Quiz */}
      <QuizEngine
        subjectId={subject.id}
        subjectShortName={subject.shortName}
        accentColor={subject.accentColor}
        questions={subject.quiz}
        bestRecord={progress.quizScores[subject.id]}
        onSaveScore={onSaveQuizScore}
      />
    </div>
  );
};
