'use client';

import { Code2 } from 'lucide-react';
import { PracticeMode } from '@/content/types';

interface CodeExampleBlockProps {
  code: string;
  highlightedHtml?: string;
  practiceMode: PracticeMode;
  onTryInEditor: (code: string) => void;
}

export function CodeExampleBlock({
  code,
  highlightedHtml,
  practiceMode,
  onTryInEditor,
}: CodeExampleBlockProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[#0d1117]">
      <div className="flex items-center justify-between border-b border-[#262C36] px-3 py-1.5">
        <span className="font-mono text-xs text-[#8B949E]">example.ts</span>
        {practiceMode === 'ts-sandbox' && (
          <button
            type="button"
            onClick={() => onTryInEditor(code)}
            className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium text-[#58A6FF] hover:bg-[#1F242C]"
          >
            <Code2 size={13} strokeWidth={1.5} />
            <span>Thử trong Editor</span>
          </button>
        )}
      </div>
      <div
        className="overflow-x-auto p-3 text-xs leading-relaxed [&>pre]:!m-0 [&>pre]:!bg-transparent"
        dangerouslySetInnerHTML={{
          __html: highlightedHtml ?? `<pre><code>${code}</code></pre>`,
        }}
      />
    </div>
  );
}
