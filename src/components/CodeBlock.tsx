import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import type { CodeSnippet } from '../types/syllabus';

interface CodeBlockProps {
  snippet: CodeSnippet;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ snippet }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="code-block-card rounded-xl border border-strong overflow-hidden my-3">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-900 text-slate-200 border-b border-slate-700/80 print-code-header">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-sky-400 shrink-0 no-print" />
          <span className="text-xs font-semibold truncate">
            {snippet.title || snippet.language.toUpperCase()}
          </span>
          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono uppercase text-slate-300 shrink-0">
            {snippet.language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="no-print inline-flex items-center gap-1 rounded-md bg-slate-800 hover:bg-slate-700 px-2.5 py-1 text-xs font-medium text-slate-100 transition-colors cursor-pointer shrink-0"
          aria-label={`Copy ${snippet.title || snippet.language} code`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="m-0 p-3.5 overflow-x-auto text-[13px] leading-relaxed bg-[#0f172a] text-slate-100 font-mono">
        <code>{snippet.code}</code>
      </pre>
      {snippet.caption && (
        <div className="px-3.5 py-2 text-xs text-muted bg-subtle border-t border-subtle">
          {snippet.caption}
        </div>
      )}
    </div>
  );
};
