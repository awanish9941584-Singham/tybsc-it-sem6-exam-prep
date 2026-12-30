import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import katex from 'katex';
import type { QuizQuestion, QuizScoreRecord } from '../types/syllabus';
import { fisherYatesShuffle } from '../utils/shuffle';
import { MathText } from './MathText';

interface ShuffledOption {
  text: string;
  isCorrect: boolean;
}

interface ShuffledQuizItem {
  original: QuizQuestion;
  options: ShuffledOption[];
}

interface QuizEngineProps {
  subjectId: string;
  subjectShortName: string;
  accentColor: string;
  questions: QuizQuestion[];
  bestRecord?: QuizScoreRecord;
  onSaveScore: (subjectId: string, score: number, total: number) => void;
}

type ModuleFilter = 'all' | 1 | 2;

function buildShuffledDeck(pool: QuizQuestion[]): ShuffledQuizItem[] {
  const shuffledQuestions = fisherYatesShuffle(pool);
  return shuffledQuestions.map((q) => {
    const taggedOptions: ShuffledOption[] = q.options.map((opt, idx) => ({
      text: opt,
      isCorrect: idx === q.correctIndex,
    }));
    return {
      original: q,
      options: fisherYatesShuffle(taggedOptions),
    };
  });
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  subjectId,
  subjectShortName,
  accentColor,
  questions,
  bestRecord,
  onSaveScore,
}) => {
  const [filter, setFilter] = useState<ModuleFilter>('all');
  const [deck, setDeck] = useState<ShuffledQuizItem[]>(() => buildShuffledDeck(questions));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const filteredPool = useMemo(
    () => (filter === 'all' ? questions : questions.filter((q) => q.module === filter)),
    [filter, questions]
  );

  const startFreshAttempt = (pool: QuizQuestion[]) => {
    setDeck(buildShuffledDeck(pool));
    setCurrentIndex(0);
    setSelectedIdx(null);
    setScore(0);
    setWrongIds([]);
    setFinished(false);
  };

  const handleFilterChange = (next: ModuleFilter) => {
    setFilter(next);
    const nextPool = next === 'all' ? questions : questions.filter((q) => q.module === next);
    startFreshAttempt(nextPool);
  };

  const currentItem = deck[currentIndex];
  const answered = selectedIdx !== null;

  const handleChoose = (optIdx: number) => {
    if (answered || !currentItem) return;
    setSelectedIdx(optIdx);
    const isCorrect = currentItem.options[optIdx].isCorrect;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    } else {
      setWrongIds((prev) => [...prev, currentItem.original.id]);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < deck.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
      onSaveScore(subjectId, score, deck.length);
    }
  };

  const handleRetryIncorrect = () => {
    const wrongPool = questions.filter((q) => wrongIds.includes(q.id));
    if (wrongPool.length > 0) {
      startFreshAttempt(wrongPool);
    }
  };

  const mod1Count = questions.filter((q) => q.module === 1).length;
  const mod2Count = questions.filter((q) => q.module === 2).length;
  const progressPct = deck.length > 0 ? Math.round(((currentIndex + (answered ? 1 : 0)) / deck.length) * 100) : 0;

  return (
    <section
      id="quiz-section"
      className="no-print print-quiz rounded-2xl border border-subtle bg-card p-4 sm:p-6 shadow-xs scroll-mt-24"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider mb-1" style={{ color: accentColor }}>
            <Shuffle className="w-3.5 h-3.5" />
            Interactive Self-Test • True Fisher-Yates Shuffle
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-primary m-0">
            {subjectShortName} Randomized MCQ Quiz
          </h2>
          <p className="text-xs text-muted m-0 mt-0.5">
            Both question order and option order shuffle freshly on every start &amp; reset.
          </p>
        </div>
        {bestRecord && (
          <div
            className="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold"
            style={{
              backgroundColor: 'var(--ok-bg)',
              borderColor: 'var(--ok-border)',
              color: 'var(--ok-ink)',
            }}
          >
            <Award className="w-4 h-4 shrink-0" />
            Best: {bestRecord.bestScore}/{bestRecord.total} ({bestRecord.bestPercent}%)
          </div>
        )}
      </div>

      {/* Filter pills & reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-subtle mb-4">
        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'all', label: `All (${questions.length})` },
            { id: 1, label: `Module 1 (${mod1Count})` },
            { id: 2, label: `Module 2 (${mod2Count})` },
          ] as { id: ModuleFilter; label: string }[]).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className="rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
                style={
                  active
                    ? {
                        backgroundColor: accentColor,
                        borderColor: accentColor,
                        color: '#ffffff',
                      }
                    : {
                        backgroundColor: 'var(--surface-subtle)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-secondary)',
                      }
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => startFreshAttempt(filteredPool)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:border-strong cursor-pointer transition-colors"
        >
          <Shuffle className="w-3.5 h-3.5" />
          New Shuffled Attempt
        </button>
      </div>

      {/* Progress Bar */}
      {!finished && deck.length > 0 && (
        <div className="mb-5">
          <div className="flex items-center justify-between text-xs font-semibold text-secondary mb-1.5">
            <span>
              Question {currentIndex + 1} of {deck.length} (Module {currentItem.original.module})
            </span>
            <span>
              Live Score: <strong className="text-primary">{score}</strong> / {currentIndex + (answered ? 1 : 0)}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-subtle overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%`, backgroundColor: accentColor }}
            />
          </div>
        </div>
      )}

      {/* Active Question */}
      {!finished && currentItem && (
        <div>
          <div className="text-base sm:text-lg font-bold text-primary leading-snug mb-3">
            <MathText text={currentItem.original.question} />
          </div>
          {currentItem.original.questionLatex && (
            <div
              className="rounded-xl border border-subtle bg-subtle/60 px-4 py-2.5 mb-4 overflow-x-auto"
              dangerouslySetInnerHTML={{
                __html: katex.renderToString(currentItem.original.questionLatex, {
                  displayMode: true,
                  throwOnError: false,
                  strict: false,
                }),
              }}
            />
          )}

          <div className="space-y-2.5">
            {currentItem.options.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isPicked = selectedIdx === idx;
              let cardStyle: React.CSSProperties = {
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              };
              let badge = null;

              if (answered) {
                if (opt.isCorrect) {
                  cardStyle = {
                    backgroundColor: 'var(--ok-bg)',
                    borderColor: 'var(--ok-border)',
                    color: 'var(--ok-ink)',
                  };
                  badge = <CheckCircle2 className="w-5 h-5 shrink-0" />;
                } else if (isPicked && !opt.isCorrect) {
                  cardStyle = {
                    backgroundColor: 'var(--err-bg)',
                    borderColor: 'var(--err-border)',
                    color: 'var(--err-ink)',
                  };
                  badge = <XCircle className="w-5 h-5 shrink-0" />;
                }
              }

              return (
                <button
                  key={`${currentItem.original.id}-${idx}`}
                  type="button"
                  disabled={answered}
                  onClick={() => handleChoose(idx)}
                  className="w-full text-left rounded-xl border-2 px-4 py-3 flex items-center justify-between gap-3 transition-all cursor-pointer disabled:cursor-default hover:opacity-95"
                  style={cardStyle}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-extrabold">
                      {letter}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium leading-snug">
                      <MathText text={opt.text} />
                    </span>
                  </div>
                  {badge}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="mt-4 rounded-xl border border-subtle bg-subtle/70 p-4">
              <div className="text-xs font-extrabold uppercase tracking-wide text-secondary mb-1">
                {currentItem.options[selectedIdx].isCorrect ? 'Correct! Explanation:' : 'Incorrect — Explanation:'}
              </div>
              <p className="m-0 text-sm text-primary leading-relaxed">
                <MathText text={currentItem.original.explanation} />
              </p>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-lg px-4 py-2 text-sm font-bold text-white cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accentColor }}
                >
                  {currentIndex + 1 < deck.length ? 'Next Question →' : 'View Final Score'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Results Summary */}
      {finished && (
        <div className="text-center py-4">
          <div
            className="inline-flex h-16 w-16 items-center justify-center rounded-2xl mb-3"
            style={{ backgroundColor: 'var(--accent-soft)', color: accentColor }}
          >
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-extrabold text-primary m-0">
            Score: {score} / {deck.length} ({Math.round((score / Math.max(1, deck.length)) * 100)}%)
          </h3>
          <p className="text-sm text-muted mt-1 mb-5">
            {score === deck.length
              ? 'Perfect score! Every concept locked in.'
              : score / deck.length >= 0.75
              ? 'Strong exam readiness! Retry the missed items to hit 100%.'
              : 'Good practice run. Review the explanations and retry incorrect questions.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {wrongIds.length > 0 && (
              <button
                type="button"
                onClick={handleRetryIncorrect}
                className="inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2.5 text-sm font-bold cursor-pointer transition-colors"
                style={{
                  borderColor: 'var(--err-border)',
                  backgroundColor: 'var(--err-bg)',
                  color: 'var(--err-ink)',
                }}
              >
                <RotateCcw className="w-4 h-4" />
                Retry Incorrect Only ({wrongIds.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => startFreshAttempt(filteredPool)}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white cursor-pointer transition-opacity hover:opacity-90"
              style={{ backgroundColor: accentColor }}
            >
              <Shuffle className="w-4 h-4" />
              New Shuffled Attempt
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
