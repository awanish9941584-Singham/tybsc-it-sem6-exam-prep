import React, { useMemo, useState } from 'react';
import katex from 'katex';
import { Check, Copy, Sigma } from 'lucide-react';
import type { MathBlock } from '../types/syllabus';

interface FormulaBoxProps {
  formula: MathBlock;
}

export const FormulaBox: React.FC<FormulaBoxProps> = ({ formula }) => {
  const [copied, setCopied] = useState(false);

  const html = useMemo(
    () =>
      katex.renderToString(formula.latex, {
        displayMode: formula.display !== false,
        throwOnError: false,
        strict: false,
      }),
    [formula.latex, formula.display]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formula.latex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="formula-box-card rounded-xl border border-subtle bg-subtle/60 px-4 py-3 my-2.5">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
          <Sigma className="w-3.5 h-3.5 shrink-0" />
          {formula.label || 'Formula'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="no-print inline-flex items-center gap-1 rounded-md border border-subtle bg-card px-2 py-0.5 text-xs font-medium text-secondary hover:border-strong cursor-pointer transition-colors"
          aria-label="Copy LaTeX formula"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-600" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <div
        className="overflow-x-auto py-1 text-primary"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {formula.note && (
        <p className="mt-1.5 text-xs text-muted leading-relaxed">{formula.note}</p>
      )}
    </div>
  );
};
