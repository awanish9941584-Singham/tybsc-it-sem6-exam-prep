import React from 'react';
import {
  ArrowLeft,
  Bookmark,
  Calculator,
  CheckCircle2,
  CheckSquare,
  Circle,
  FlaskConical,
  HelpCircle,
  Sigma,
  TerminalSquare,
} from 'lucide-react';
import type { PracticalItem, PracticalSubject, PrintScope, StudyProgress } from '../types/syllabus';
import { CodeBlock } from './CodeBlock';
import { FormulaBox } from './FormulaBox';
import { MathText } from './MathText';
import { PrintControls } from './PrintControls';
import { QuizEngine } from './QuizEngine';
import { SvgDiagram } from './SvgDiagram';
import katex from 'katex';

interface PracticalPageProps {
  subject: PracticalSubject;
  progress: StudyProgress;
  onBack: () => void;
  onToggleRevised: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onSaveQuizScore: (subjectId: string, score: number, total: number) => void;
  onPrint: (scope: PrintScope) => void;
}

const PracticalCard: React.FC<{
  item: PracticalItem;
  moduleNumber: 1 | 2;
  accentColor: string;
  isRevised: boolean;
  isBookmarked: boolean;
  onToggleRevised: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}> = ({
  item,
  moduleNumber,
  accentColor,
  isRevised,
  isBookmarked,
  onToggleRevised,
  onToggleBookmark,
}) => {
  const answerLatexHtml = item.workedExample?.answerLatex
    ? katex.renderToString(item.workedExample.answerLatex, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      })
    : null;

  return (
    <article
      id={item.id}
      className="practical-card rounded-2xl border border-subtle bg-card p-4 sm:p-6 shadow-xs scroll-mt-24"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-extrabold text-white shrink-0"
            style={{ backgroundColor: accentColor }}
          >
            M{moduleNumber} • Lab {item.syllabusNumber ? `${item.number} (Syl. ${item.syllabusNumber})` : item.number}
          </span>
          {item.tool && (
            <span className="rounded-full border border-subtle bg-subtle px-2.5 py-0.5 text-[11px] font-semibold text-secondary">
              {item.tool}
            </span>
          )}
        </div>

        <div className="no-print flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleBookmark(item.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-subtle bg-subtle/70 px-2.5 py-1 text-xs font-semibold cursor-pointer hover:border-strong"
            style={
              isBookmarked
                ? {
                    backgroundColor: 'var(--warn-bg)',
                    borderColor: 'var(--warn-border)',
                    color: 'var(--warn-ink)',
                  }
                : { color: 'var(--ink-secondary)' }
            }
          >
            <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleRevised(item.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-subtle bg-subtle/70 px-2.5 py-1 text-xs font-semibold cursor-pointer hover:border-strong"
            style={
              isRevised
                ? {
                    backgroundColor: 'var(--ok-bg)',
                    borderColor: 'var(--ok-border)',
                    color: 'var(--ok-ink)',
                  }
                : { color: 'var(--ink-secondary)' }
            }
          >
            {isRevised ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
            <span>{isRevised ? 'Revised' : 'Mark Done'}</span>
          </button>
        </div>
      </div>

      <h3 className="text-lg font-extrabold text-primary m-0 mb-2 leading-snug">
        {item.title}
      </h3>

      {/* Aim */}
      <div
        className="rounded-xl border-l-4 px-3.5 py-2.5 mb-3"
        style={{ backgroundColor: 'var(--accent-soft)', borderLeftColor: accentColor }}
      >
        <span className="block text-[10px] font-extrabold uppercase tracking-wider mb-0.5" style={{ color: 'var(--accent-ink)' }}>
          Aim
        </span>
        <p className="m-0 text-sm font-semibold text-primary leading-relaxed">
          <MathText text={item.aim} />
        </p>
      </div>

      {/* Theory Brief */}
      <p className="text-sm text-secondary leading-relaxed m-0 mb-3">
        <strong className="text-primary">Concept Brief: </strong>
        <MathText text={item.theoryBrief} />
      </p>

      {/* Prerequisites */}
      {item.prerequisites && item.prerequisites.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-1.5 text-xs">
          <strong className="text-muted uppercase text-[10px] tracking-wider mr-1">Prerequisites:</strong>
          {item.prerequisites.map((pr, idx) => (
            <span key={idx} className="rounded-md border border-subtle bg-subtle px-2 py-0.5 text-secondary">
              {pr}
            </span>
          ))}
        </div>
      )}

      {/* Diagram (Packet Tracer Topology / CloudSim / GIS Pipeline) */}
      {item.diagramId && (
        <div className="my-3">
          <SvgDiagram
            id={item.diagramId}
            title={`Topology / Architecture — Lab ${item.number}: ${item.title}`}
            caption={item.aim}
          />
        </div>
      )}

      {/* IP Addressing / Configuration Table */}
      {item.addressingTable && (
        <div className="my-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-muted mb-1.5">
            {item.addressingTable.caption || 'IP Addressing Table'}
          </div>
          <div tabIndex={0} role="region" aria-label={item.addressingTable.caption || 'Addressing table'} className="table-wrapper thin-scroll">
            <table className="responsive-study-table min-w-[460px] text-xs border border-subtle rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-subtle text-left uppercase tracking-wide text-secondary">
                  {item.addressingTable.headers.map((h, hi) => (
                    <th key={hi} className="px-3 py-2 border-b border-strong border-r border-subtle last:border-r-0 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {item.addressingTable.rows.map((row, ri) => (
                  <tr key={ri} className={ri % 2 === 0 ? 'bg-card' : 'bg-subtle/35'}>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className={`px-3 py-1.5 border-b border-subtle border-r last:border-r-0 text-secondary ${
                          ci >= 2 ? 'font-mono' : 'font-semibold text-primary'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Formulas (6PM1 Maths practicals) */}
      {item.formulas && item.formulas.length > 0 && (
        <div className="my-3">
          {item.formulas.map((f, idx) => (
            <FormulaBox key={idx} formula={f} />
          ))}
        </div>
      )}

      {/* Step-by-step Procedure */}
      {item.steps.length > 0 && (
        <div className="my-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-muted mb-1.5">
            Step-by-Step Procedure
          </div>
          <ol className="list-decimal pl-5 space-y-1.5 m-0 text-sm text-secondary">
            {item.steps.map((st, idx) => (
              <li key={idx} className="leading-relaxed">
                <MathText text={st} />
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Worked Example (6PM1) */}
      {item.workedExample && (
        <div className="worked-example-box my-4 rounded-xl border border-strong bg-subtle/40 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="w-4 h-4 shrink-0" style={{ color: accentColor }} />
            <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
              Scientific Calculator Step-by-Step Solved Example
            </span>
          </div>
          <p className="m-0 mb-2 text-sm font-semibold text-primary leading-relaxed">
            <MathText text={item.workedExample.problem} />
          </p>
          {item.workedExample.given.length > 0 && (
            <div className="rounded-lg border border-subtle bg-card px-3 py-2 mb-3 text-xs text-secondary">
              <strong className="text-primary">Given: </strong>
              <span className="inline-flex flex-wrap gap-x-3 gap-y-1">
                {item.workedExample.given.map((g, i) => (
                  <span key={i}><MathText text={g} /></span>
                ))}
              </span>
            </div>
          )}
          <div className="space-y-2.5">
            {item.workedExample.steps.map((step, sIdx) => (
              <div key={sIdx} className="rounded-lg border border-subtle bg-card p-3">
                <div className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: accentColor }}>
                  Step {sIdx + 1}: {step.title}
                </div>
                <p className="m-0 text-xs sm:text-sm text-secondary leading-relaxed">
                  <MathText text={step.detail} />
                </p>
                {step.latex && <FormulaBox formula={{ latex: step.latex, label: `Step ${sIdx + 1}` }} />}
                {step.table && (
                  <div className="mt-2 table-wrapper thin-scroll">
                    <table className="responsive-study-table text-xs border border-subtle">
                      {step.table.caption && (
                        <caption className="text-left text-[11px] font-semibold text-muted pb-1">{step.table.caption}</caption>
                      )}
                      <thead>
                        <tr className="bg-subtle">
                          {step.table.headers.map((h, hi) => (
                            <th key={hi} className="px-2.5 py-1.5 border-b border-strong border-r border-subtle last:border-r-0 text-left font-bold text-primary">
                              <MathText text={h} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {step.table.rows.map((r, ri) => (
                          <tr key={ri} className={ri % 2 === 0 ? 'bg-card' : 'bg-subtle/35'}>
                            {r.map((cell, ci) => (
                              <td key={ci} className="px-2.5 py-1.5 border-b border-subtle border-r last:border-r-0 font-mono text-secondary">
                                <MathText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div
            className="mt-3 rounded-lg border px-3.5 py-2 font-semibold text-sm"
            style={{ backgroundColor: 'var(--ok-bg)', borderColor: 'var(--ok-border)', color: 'var(--ok-ink)' }}
          >
            <strong>Final Answer: </strong>
            <MathText text={item.workedExample.finalAnswer} />
            {answerLatexHtml && <span className="ml-2" dangerouslySetInnerHTML={{ __html: answerLatexHtml }} />}
          </div>
        </div>
      )}

      {/* Code / CLI Blocks */}
      {item.codeBlocks.map((cb, idx) => (
        <CodeBlock key={idx} snippet={cb} />
      ))}

      {/* Verification & Expected Output */}
      {(item.verificationSteps?.length || item.expectedOutput) && (
        <div className="my-3 rounded-xl border border-subtle bg-subtle/40 p-3.5 space-y-2">
          {item.verificationSteps && item.verificationSteps.length > 0 && (
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-primary mb-1">
                <TerminalSquare className="w-3.5 h-3.5" style={{ color: accentColor }} />
                Verification Commands / Checks
              </div>
              <ul className="m-0 pl-4 space-y-1 text-xs sm:text-sm text-secondary">
                {item.verificationSteps.map((vs, idx) => (
                  <li key={idx}><MathText text={vs} /></li>
                ))}
              </ul>
            </div>
          )}
          {item.expectedOutput && (
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-muted mb-1">
                Expected Output
              </div>
              <pre className="m-0 rounded-lg border border-subtle bg-card p-2.5 text-xs font-mono text-primary overflow-x-auto whitespace-pre-wrap">
                {item.expectedOutput}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Viva Questions */}
      {item.vivaQuestions.length > 0 && (
        <div className="mt-4 pt-3 border-t border-subtle">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: accentColor }}>
            <HelpCircle className="w-3.5 h-3.5" />
            Viva-Voce Questions
          </div>
          <div className="space-y-2">
            {item.vivaQuestions.map((vq, idx) => (
              <div key={idx} className="rounded-lg border border-subtle bg-subtle/50 px-3 py-2 text-xs sm:text-sm">
                <div className="font-bold text-primary">Q: <MathText text={vq.q} /></div>
                <div className="text-secondary mt-0.5">A: <MathText text={vq.a} /></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

export const PracticalPage: React.FC<PracticalPageProps> = ({
  subject,
  progress,
  onBack,
  onToggleRevised,
  onToggleBookmark,
  onSaveQuizScore,
  onPrint,
}) => {
  const allIds = subject.modules.flatMap((m) => m.items.map((it) => it.id));
  const doneCount = allIds.filter((id) => progress.revisedIds.includes(id)).length;
  const pct = allIds.length > 0 ? Math.round((doneCount / allIds.length) * 100) : 0;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6 study-content">
      {/* Print-only header */}
      <div className="print-only border-b-2 border-slate-900 pb-3 mb-4">
        <div className="text-[9pt] uppercase tracking-widest text-slate-600 font-bold">
          University of Mumbai / Ghanshyamdas Saraf College (Autonomous) • TYBSc IT Sem VI Practical Manual (AY 2026–27)
        </div>
        <h1 className="m-0 mt-1 text-xl font-extrabold text-slate-900">
          {subject.name} ({subject.shortName})
        </h1>
        <div className="text-[9pt] text-slate-700 mt-1">
          {subject.vertical} Practical • {subject.credits} Credits ({subject.hours} hrs) • {subject.totalMarks} Marks • {subject.paperPattern}
        </div>
      </div>

      {/* Interactive header */}
      <section className="no-print rounded-3xl border border-subtle bg-card p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-subtle px-3 py-1.5 text-xs font-bold text-primary hover:border-strong cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Subjects
          </button>
          <span className="rounded-full border border-subtle bg-subtle px-3 py-1 text-xs font-bold text-secondary">
            {subject.vertical} Practical • {subject.credits} Credits • {subject.totalMarks} Marks
          </span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-primary m-0 leading-tight">
            {subject.name}{' '}
            <span className="text-muted font-bold">({subject.shortName})</span>
          </h1>
          <p className="text-sm text-secondary mt-1.5 mb-0 leading-relaxed">{subject.summary}</p>
        </div>

        <div
          className="rounded-xl border px-4 py-3 text-xs sm:text-sm leading-relaxed"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'color-mix(in srgb, var(--accent) 30%, transparent)',
            color: 'var(--ink-primary)',
          }}
        >
          <strong style={{ color: subject.accentColor }}>Practical Exam Pattern ({subject.examDuration}): </strong>
          {subject.paperPattern}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-[220px]">
            <CheckSquare className="w-4 h-4 shrink-0" style={{ color: subject.accentColor }} />
            <div className="flex-1">
              <div className="flex justify-between text-xs font-semibold text-secondary mb-1">
                <span>Labs Completed</span>
                <span className="font-mono font-bold text-primary">
                  {doneCount}/{allIds.length} ({pct}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-subtle overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: subject.accentColor }} />
              </div>
            </div>
          </div>
          <PrintControls onPrint={onPrint} subjectShortName={subject.shortName} />
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-subtle">
          <button
            type="button"
            onClick={() => scrollTo('prac-mod-1')}
            className="rounded-lg border border-subtle bg-subtle px-3 py-1.5 text-xs font-bold text-primary cursor-pointer"
          >
            Module 1 ({subject.modules[0].items.length} Labs)
          </button>
          <button
            type="button"
            onClick={() => scrollTo('prac-mod-2')}
            className="rounded-lg border border-subtle bg-subtle px-3 py-1.5 text-xs font-bold text-primary cursor-pointer"
          >
            Module 2 ({subject.modules[1].items.length} Labs)
          </button>
          <button
            type="button"
            onClick={() => scrollTo('cheatsheet-section')}
            className="rounded-lg border border-subtle bg-subtle px-3 py-1.5 text-xs font-bold text-primary cursor-pointer"
          >
            Quick Reference ({subject.cheatSheet.length})
          </button>
          <button
            type="button"
            onClick={() => scrollTo('quiz-section')}
            className="rounded-lg px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            style={{ backgroundColor: subject.accentColor }}
          >
            Practice Quiz ({subject.quiz.length} MCQs)
          </button>
        </div>
      </section>

      {/* Modules */}
      {subject.modules.map((mod) => {
        const modClass = mod.moduleNumber === 1 ? 'print-mod1' : 'print-mod2 print-page-break-before';
        const embeddedDiagrams = new Set(mod.items.map((it) => it.diagramId).filter(Boolean));
        const extraDiagrams = (mod.diagrams || []).filter((d) => !embeddedDiagrams.has(d.id));

        return (
          <section key={mod.moduleNumber} id={`prac-mod-${mod.moduleNumber}`} className={`${modClass} space-y-4 scroll-mt-24`}>
            <div className="print-card rounded-2xl border border-subtle bg-card p-4 sm:p-5 border-l-4" style={{ borderLeftColor: subject.accentColor }}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider" style={{ color: subject.accentColor }}>
                  <FlaskConical className="w-4 h-4" />
                  Module {mod.moduleNumber} Practicals
                </div>
                <span className="rounded-full bg-subtle px-2.5 py-0.5 text-[11px] font-bold text-secondary">
                  {mod.items.length} Experiments
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-primary m-0">{mod.title}</h2>
              {mod.subtitle && <p className="text-xs sm:text-sm text-muted m-0 mt-1">{mod.subtitle}</p>}
            </div>

            {extraDiagrams.map((d) => (
              <SvgDiagram key={d.id} id={d.id} title={d.title} caption={d.caption} />
            ))}

            <div className="space-y-4">
              {mod.items.map((it) => (
                <PracticalCard
                  key={it.id}
                  item={it}
                  moduleNumber={mod.moduleNumber}
                  accentColor={subject.accentColor}
                  isRevised={progress.revisedIds.includes(it.id)}
                  isBookmarked={progress.bookmarkedIds.includes(it.id)}
                  onToggleRevised={onToggleRevised}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>
          </section>
        );
      })}

      {/* Cheat sheet */}
      <section id="cheatsheet-section" className="print-cheatsheet print-page-break-before space-y-4 scroll-mt-24">
        <div className="print-card rounded-2xl border border-subtle bg-card p-5 border-l-4" style={{ borderLeftColor: subject.accentColor }}>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider mb-1" style={{ color: subject.accentColor }}>
            <Sigma className="w-4 h-4" />
            Lab Exam &amp; Viva Quick Reference
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-primary m-0">
            {subject.shortName} — Commands, Formulas &amp; Key Viva Terms
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {subject.cheatSheet.map((item, idx) => (
            <div key={idx} className="cheatsheet-item rounded-xl border border-subtle bg-card p-4 shadow-xs">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="text-sm sm:text-base font-extrabold text-primary m-0">{item.term}</h3>
                {item.category && (
                  <span className="shrink-0 rounded-full bg-subtle px-2 py-0.5 text-[10px] font-bold text-muted uppercase">
                    {item.category}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-secondary m-0 leading-relaxed">
                <MathText text={item.definition} />
              </p>
              {item.formulaLatex && <FormulaBox formula={{ latex: item.formulaLatex, label: 'Formula' }} />}
            </div>
          ))}
        </div>
      </section>

      {/* Quiz */}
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
