import React from 'react';
import { getTheoryDiagram } from './diagrams/theoryDiagrams';
import { getPracticalDiagram } from './diagrams/practicalDiagrams';

interface SvgDiagramProps {
  id: string;
  title: string;
  caption: string;
}

export const SvgDiagram: React.FC<SvgDiagramProps> = ({ id, title, caption }) => {
  const diagram = getTheoryDiagram(id) ?? getPracticalDiagram(id);

  if (!diagram) {
    return null;
  }

  return (
    <figure className="svg-diagram-card rounded-2xl border border-subtle bg-white p-4 my-4 shadow-xs text-slate-900">
      <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-slate-200">
        <span className="text-xs sm:text-sm font-extrabold text-slate-900">{title}</span>
        <span className="rounded-full bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 shrink-0">
          SVG Diagram
        </span>
      </div>
      <div className="w-full overflow-x-auto flex justify-center">{diagram}</div>
      <figcaption className="mt-2.5 pt-2 border-t border-slate-100 text-xs text-slate-600 text-center leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
};
