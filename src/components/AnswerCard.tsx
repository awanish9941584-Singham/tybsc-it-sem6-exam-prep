import React from 'react';
import { Bookmark, CheckCircle2, Circle, Lightbulb, Calculator } from 'lucide-react';
import type { TheoryQuestion } from '../types/syllabus';
import { FormulaBox } from './FormulaBox';
import { MathText } from './MathText';
import { SvgDiagram } from './SvgDiagram';
import katex from 'katex';

interface AnswerCardProps {
  q: TheoryQuestion;
  moduleNumber: 1 | 2;
  subjectAccent: string;
  isRevised: boolean;
  isBookmarked: boolean;
  onToggleRevised: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  diagramTitle?: string;
  diagramCaption?: string;
}

export const AnswerCard: React.FC<AnswerCardProps> = ({
  q,
  moduleNumber,
  subjectAccent,
  isRevised,
  isBookmarked,
  onToggleRevised,
  onToggleBookmark,
  diagramTitle,
  diagramCaption,
}) => {
  const typeLabel =
    q.questionType === 'essay'
      ? `${q.marks}M Essay`
      : q.questionType === 'short-note'
      ? `${q.marks}M Short Note`
      : q.questionType === 'numerical'
      ? `${q.marks}M Numerical`
      : `${q.marks} Marks`;

  const answerLatexHtml = q.workedExample?.answerLatex
    ? katex.renderToString(q.workedExample.answerLatex, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      })
    : null;

  return (
    <article
      id={q.id}
      className="answer-card rounded-2xl border border-subtle bg-card p-4 sm:p-6 shadow-xs transition-colors scroll-mt-24"
    >
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span
            className="inline-flex items-center justify-center rounded-lg px-2.5 py-1 text-xs font-extrabold text-white shrink-0"
            style={{ backgroundColor: subjectAccent }}
          >
            M{moduleNumber} • Q{q.number}
          </span>
          <span className="inline-flex items-center rounded-full border border-subtle bg-subtle px-2.5 py-0.5 text-[11px] font-semibold text-secondary">
            {typeLabel}
          </span>
          <span className="text-xs font-medium text-muted truncate max-w-[320px] sm:max-w-none">
            {q.subtopic}
          </span>
          {q.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide accent-chip"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action controls */}
        <div className="no-print flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleBookmark(q.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-subtle bg-subtle/70 px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors hover:border-strong"
            style={
              isBookmarked
                ? {
                    backgroundColor: 'var(--warn-bg)',
                    borderColor: 'var(--warn-border)',
                    color: 'var(--warn-ink)',
                  }
                : { color: 'var(--ink-secondary)' }
            }
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleRevised(q.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-subtle bg-subtle/70 px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors hover:border-strong"
            style={
              isRevised
                ? {
                    backgroundColor: 'var(--ok-bg)',
                    borderColor: 'var(--ok-border)',
                    color: 'var(--ok-ink)',
                  }
                : { color: 'var(--ink-secondary)' }
            }
            aria-pressed={isRevised}
            aria-label={isRevised ? 'Mark as not revised' : 'Mark as revised'}
          >
            {isRevised ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
            <span>{isRevised ? 'Revised' : 'Mark Revised'}</span>
          </button>
        </div>
      </div>

      {/* Question text */}
      <h3 className="text-base sm:text-lg font-bold text-primary leading-snug m-0 mb-3">
        <MathText text={q.question} />
      </h3>

      {/* Definition / Exam Intro */}
      <div
        className="rounded-xl border-l-4 px-3.5 py-2.5 mb-4 text-secondary"
        style={{
          backgroundColor: 'var(--accent-soft)',
          borderLeftColor: subjectAccent,
        }}
      >
        <span className="block text-[11px] font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--accent-ink)' }}>
          Definition / Exam Introduction
        </span>
        <p className="m-0 leading-relaxed text-primary">
          <MathText text={q.definition} />
        </p>
      </div>

      {/* Formulas (if any) */}
      {q.formulas && q.formulas.length > 0 && (
        <div className="mb-4">
          {q.formulas.map((f, idx) => (
            <FormulaBox key={idx} formula={f} />
          ))}
        </div>
      )}

      {/* Structured Key Points */}
      <ol className="list-decimal pl-5 space-y-2 m-0 text-secondary">
        {q.points.map((pt, idx) => (
          <li key={idx} className="leading-relaxed pl-1">
            <strong className="font-bold text-primary">
              <MathText text={pt.heading} />:{' '}
            </strong>
            <MathText text={pt.text} />
          </li>
        ))}
      </ol>

      {/* Worked Numerical Example */}
      {q.workedExample && (
        <div className="worked-example-box mt-5 rounded-xl border border-strong bg-subtle/40 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="w-4 h-4 shrink-0" style={{ color: subjectAccent }} />
            <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
              Worked Step-by-Step Numerical Problem
            </span>
          </div>
          <p className="m-0 mb-2 font-medium text-primary leading-relaxed">
            <MathText text={q.workedExample.problem} />
          </p>
          {q.workedExample.given.length > 0 && (
            <div className="rounded-lg border border-subtle bg-card px-3 py-2 mb-3 text-sm text-secondary">
              <strong className="text-primary">Given: </strong>
              <span className="inline-flex flex-wrap gap-x-3 gap-y-1">
                {q.workedExample.given.map((g, i) => (
                  <span key={i}>
                    <MathText text={g} />
                  </span>
                ))}
              </span>
            </div>
          )}
          <div className="space-y-3">
            {q.workedExample.steps.map((step, sIdx) => (
              <div key={sIdx} className="rounded-lg border border-subtle bg-card p-3">
                <div className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: subjectAccent }}>
                  Step {sIdx + 1}: {step.title}
                </div>
                <p className="m-0 text-sm text-secondary leading-relaxed">
                  <MathText text={step.detail} />
                </p>
                {step.latex && (
                  <div className="mt-2">
                    <FormulaBox formula={{ latex: step.latex, label: `Calculation — Step ${sIdx + 1}` }} />
                  </div>
                )}
                {step.table && (
                  <div className="mt-2 table-wrapper thin-scroll">
                    <table className="responsive-study-table text-xs border border-subtle rounded-lg overflow-hidden">
                      {step.table.caption && (
                        <caption className="text-left text-xs font-semibold text-muted pb-1">
                          {step.table.caption}
                        </caption>
                      )}
                      <thead>
                        <tr className="bg-subtle">
                          {step.table.headers.map((h, hi) => (
                            <th
                              key={hi}
                              className="px-2.5 py-1.5 text-left font-bold text-primary border-b border-strong border-r border-subtle last:border-r-0"
                            >
                              <MathText text={h} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {step.table.rows.map((row, ri) => (
                          <tr key={ri} className={ri % 2 === 0 ? 'bg-card' : 'bg-subtle/35'}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className="px-2.5 py-1.5 text-secondary border-b border-subtle border-r last:border-r-0 font-mono text-[12px]"
                              >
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
            className="mt-3 rounded-lg border px-3.5 py-2.5 font-semibold text-sm"
            style={{
              backgroundColor: 'var(--ok-bg)',
              borderColor: 'var(--ok-border)',
              color: 'var(--ok-ink)',
            }}
          >
            <strong>Final Answer: </strong>
            <MathText text={q.workedExample.finalAnswer} />
            {answerLatexHtml && (
              <span
                className="ml-2 inline-block"
                dangerouslySetInnerHTML={{ __html: answerLatexHtml }}
              />
            )}
          </div>
        </div>
      )}

      {/* Optional Real-World / IT Example */}
      {q.example && (
        <div
          className="mt-4 rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed"
          style={{
            backgroundColor: 'var(--warn-bg)',
            borderColor: 'var(--warn-border)',
            color: 'var(--warn-ink)',
          }}
        >
          <div className="flex items-center gap-1.5 font-bold text-xs uppercase tracking-wide mb-0.5">
            <Lightbulb className="w-3.5 h-3.5 shrink-0" />
            {q.example.title}
          </div>
          <div className="text-primary">
            <MathText text={q.example.text} />
          </div>
        </div>
      )}

      {/* Inline linked diagram if specified */}
      {q.diagramId && (
        <div className="mt-4">
          <SvgDiagram
            id={q.diagramId}
            title={diagramTitle || `Diagram for Q${q.number}`}
            caption={diagramCaption || q.subtopic}
          />
        </div>
      )}
    </article>
  );
};
