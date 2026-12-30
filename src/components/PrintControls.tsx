import React from 'react';
import { FileText, Printer } from 'lucide-react';
import type { PrintScope } from '../types/syllabus';

interface PrintControlsProps {
  onPrint: (scope: PrintScope) => void;
  subjectShortName: string;
}

export const PrintControls: React.FC<PrintControlsProps> = ({ onPrint, subjectShortName }) => {
  return (
    <div className="no-print flex flex-wrap items-center gap-2 rounded-xl border border-subtle bg-subtle/60 p-2.5">
      <span className="inline-flex items-center gap-1.5 px-2 text-xs font-semibold text-secondary">
        <Printer className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
        A4 PDF Export ({subjectShortName}):
      </span>
      <button
        type="button"
        onClick={() => onPrint('mod1')}
        className="inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-card px-2.5 py-1.5 text-xs font-semibold text-primary hover:border-strong cursor-pointer transition-colors"
      >
        <FileText className="w-3.5 h-3.5 text-muted" />
        Print Mod 1
      </button>
      <button
        type="button"
        onClick={() => onPrint('mod2')}
        className="inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-card px-2.5 py-1.5 text-xs font-semibold text-primary hover:border-strong cursor-pointer transition-colors"
      >
        <FileText className="w-3.5 h-3.5 text-muted" />
        Print Mod 2
      </button>
      <button
        type="button"
        onClick={() => onPrint('cheatsheet')}
        className="inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-card px-2.5 py-1.5 text-xs font-semibold text-primary hover:border-strong cursor-pointer transition-colors"
      >
        Cheat Sheet
      </button>
      <button
        type="button"
        onClick={() => onPrint('full')}
        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer transition-colors"
      >
        <Printer className="w-3.5 h-3.5" />
        Print Full Subject (A4)
      </button>
    </div>
  );
};
