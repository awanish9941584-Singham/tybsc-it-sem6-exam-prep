import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'code'; value: string }
  | { kind: 'inline'; value: string }
  | { kind: 'display'; value: string };

function tokenizeRichMath(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let buffer = '';

  const flush = () => {
    if (buffer) {
      segments.push({ kind: 'text', value: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    // Escaped literal dollar sign
    if (input[i] === '\\' && input[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flush();
        segments.push({ kind: 'display', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === '$' && i + 1 < input.length && input[i + 1] !== ' ' && input[i + 1] !== '\n') {
      let end = input.indexOf('$', i + 1);
      while (end !== -1 && input[end - 1] === '\\') {
        end = input.indexOf('$', end + 1);
      }
      if (end !== -1 && end > i + 1 && input[end - 1] !== ' ') {
        const candidate = input.slice(i + 1, end);
        if (!candidate.includes('\n')) {
          flush();
          segments.push({ kind: 'inline', value: candidate });
          i = end + 1;
          continue;
        }
      }
    }

    // Inline code `...`
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1);
      if (end !== -1 && end > i + 1) {
        flush();
        segments.push({ kind: 'code', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // Bold **...**
    if (input[i] === '*' && input[i + 1] === '*') {
      const end = input.indexOf('**', i + 2);
      if (end !== -1 && end > i + 2) {
        flush();
        segments.push({ kind: 'bold', value: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }

    buffer += input[i];
    i += 1;
  }

  flush();
  return segments;
}

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const hasMarkup = text.includes('$') || text.includes('**') || text.includes('`');
  const segments = useMemo(() => (hasMarkup ? tokenizeRichMath(text) : []), [hasMarkup, text]);

  if (!hasMarkup) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        switch (seg.kind) {
          case 'text':
            return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
          case 'bold':
            return (
              <strong key={idx} className="font-bold text-primary">
                {seg.value}
              </strong>
            );
          case 'code':
            return (
              <code
                key={idx}
                className="px-1.5 py-0.5 rounded bg-subtle border border-subtle font-mono text-[0.86em] text-primary break-words"
              >
                {seg.value}
              </code>
            );
          case 'display': {
            const html = katex.renderToString(seg.value, {
              displayMode: true,
              throwOnError: false,
              strict: false,
            });
            return (
              <span
                key={idx}
                className="block my-2 overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          }
          case 'inline': {
            const html = katex.renderToString(seg.value, {
              displayMode: false,
              throwOnError: false,
              strict: false,
            });
            return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
          }
        }
      })}
    </span>
  );
};
