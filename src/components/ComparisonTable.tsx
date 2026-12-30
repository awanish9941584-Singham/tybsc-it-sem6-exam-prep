import React from 'react';
import type { ComparisonTable as ComparisonTableType } from '../types/syllabus';
import { MathText } from './MathText';

interface ComparisonTableProps {
  table: ComparisonTableType;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ table }) => {
  const captionId = `tbl-${table.id}`;

  return (
    <div className="comparison-table-card rounded-2xl border border-subtle bg-card overflow-hidden shadow-xs my-4">
      <div className="px-4 py-3 bg-subtle/80 border-b border-subtle flex items-center justify-between gap-2">
        <h4 id={captionId} className="text-sm sm:text-base font-bold text-primary m-0">
          {table.title}
        </h4>
        <span className="shrink-0 rounded-full border border-subtle bg-card px-2 py-0.5 text-[11px] font-semibold text-muted">
          Distinguish Between
        </span>
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
        className="table-wrapper thin-scroll"
      >
        <table className="responsive-study-table min-w-[560px]">
          <thead>
            <tr className="bg-subtle text-left text-xs font-bold uppercase tracking-wider text-secondary">
              <th className="px-3.5 py-2.5 border-b border-strong w-[22%]">
                {table.aspectHeader || 'Basis of Comparison'}
              </th>
              <th className="px-3.5 py-2.5 border-b border-strong border-l border-subtle">
                {table.leftHeader}
              </th>
              <th className="px-3.5 py-2.5 border-b border-strong border-l border-subtle">
                {table.rightHeader}
              </th>
              {table.thirdHeader && (
                <th className="px-3.5 py-2.5 border-b border-strong border-l border-subtle">
                  {table.thirdHeader}
                </th>
              )}
            </tr>
          </thead>
          <tbody className="text-[0.92em]">
            {table.rows.map((row, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? 'bg-card' : 'bg-subtle/35'}
              >
                <th
                  scope="row"
                  className="px-3.5 py-2.5 text-left font-semibold text-primary align-top border-b border-subtle"
                >
                  <MathText text={row.aspect} />
                </th>
                <td className="px-3.5 py-2.5 text-secondary align-top border-b border-subtle border-l">
                  <MathText text={row.left} />
                </td>
                <td className="px-3.5 py-2.5 text-secondary align-top border-b border-subtle border-l">
                  <MathText text={row.right} />
                </td>
                {table.thirdHeader && (
                  <td className="px-3.5 py-2.5 text-secondary align-top border-b border-subtle border-l">
                    <MathText text={row.third || '—'} />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
