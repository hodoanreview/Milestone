'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import { TestCase } from '@/content/types';

interface PracticePanelProps {
  code: string;
  starterCode: string;
  testCases: TestCase[];
  onCodeChange: (code: string) => void;
}

export function PracticePanel({
  code,
  starterCode,
  testCases,
  onCodeChange,
}: PracticePanelProps) {
  const [outputTab, setOutputTab] = useState<'console' | 'errors' | 'tests'>('console');

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-10 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-3">
        <span className="font-mono text-xs text-[var(--text-muted)]">index.ts</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCodeChange(starterCode)}
            className="rounded px-2 py-1 text-xs text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            Đặt lại
          </button>
          <button
            type="button"
            title="Sẽ chạy trong iframe sandbox ở Milestone 2"
            className="inline-flex items-center gap-1 rounded bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white hover:opacity-90"
          >
            <Play size={12} strokeWidth={1.5} />
            <span>Chạy code</span>
          </button>
        </div>
      </div>

      <div className="flex-1 bg-[var(--editor-bg)] p-3">
        <textarea
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          spellCheck={false}
          className="h-full min-h-[220px] w-full resize-none bg-transparent font-mono text-sm leading-relaxed text-[#E6EDF3] focus:outline-none"
        />
      </div>

      <div className="h-44 border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="flex items-center gap-4 border-b border-[var(--border)] px-3 text-xs">
          {(['console', 'errors', 'tests'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setOutputTab(t)}
              className={`border-b-2 py-2 ${
                outputTab === t
                  ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                  : 'border-transparent text-[var(--text-muted)]'
              }`}
            >
              {t === 'console'
                ? 'Console'
                : t === 'errors'
                  ? 'Lỗi TypeScript (0)'
                  : `Test Cases (${testCases.length})`}
            </button>
          ))}
        </div>
        <div className="p-3 font-mono text-xs text-[var(--text-muted)]">
          {outputTab === 'console' && 'Sẵn sàng chạy code (Monaco + Sandbox ở Milestone 2).'}
          {outputTab === 'errors' && 'Không có lỗi TypeScript.'}
          {outputTab === 'tests' && (
            <ul className="space-y-1">
              {testCases.map((tc) => (
                <li key={tc.id}>• {tc.description}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
