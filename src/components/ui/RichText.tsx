import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Render inline markdown (`code`, **bold**, *italic*) cleanly without raw backticks.
 */
export function RichText({ text, className }: RichTextProps) {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
          return (
            <code
              key={idx}
              className="mx-0.5 rounded border border-[var(--code-border)] bg-[var(--code-bg)] px-1.5 py-0.5 font-mono text-[0.88em] text-[var(--code-text)]"
            >
              {token.slice(1, -1)}
            </code>
          );
        }
        if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
          return (
            <strong key={idx} className="font-semibold text-[var(--text)]">
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith('*') && token.endsWith('*') && token.length >= 2) {
          return (
            <em key={idx} className="italic">
              {token.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
}
