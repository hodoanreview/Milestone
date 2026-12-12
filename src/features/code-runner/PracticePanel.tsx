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
  const lineCount = Math.max(1, code.split('\n').length);

  return (
    <div className="flex h-full flex-col bg-[var(--editor-bg)]">
      <div className="flex h-11 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4">
        <span className="font-mono text-sm text-[var(--text-muted)]">index.ts</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCodeChange(starterCode)}
            className="rounded-md px-2.5 py-1.5 text-sm text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            Đặt lại
          </button>
          <button
            type="button"
            title="Sẽ chạy trong iframe sandbox ở Milestone 2"
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
          >
            <Play size={14} strokeWidth={1.5} />
            <span>Chạy code</span>
          </button>
        </div>
      </div>

      {/* Editor with line numbers */}
      <div className="flex flex-1 overflow-auto bg-[var(--editor-bg)] py-3">
        <div
          aria-hidden="true"
          className="select-none border-r border-[var(--border)]/50 px-3 text-right font-mono text-[15px] leading-[1.65] text-[var(--text-muted)]/60"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          spellCheck={false}
          className="min-h-[240px] w-full flex-1 resize-none bg-transparent px-4 font-mono text-[15px] leading-[1.65] text-[#E6ECF5] focus:outline-none"
        />
      </div>

      <div className="h-48 border-t border-[var(--border)] bg-[var(--console-bg)]">
        <div className="flex items-center gap-5 border-b border-[var(--border)] bg-[var(--surface)] px-4 text-sm">
          {(['console', 'errors', 'tests'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setOutputTab(t)}
              className={`border-b-2 py-2.5 ${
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
        <div className="p-4 font-mono text-sm text-[var(--text-muted)]">
          {outputTab === 'console' && 'Sẵn sàng chạy code (Monaco + Sandbox ở Milestone 2).'}
          {outputTab === 'errors' && 'Không có lỗi TypeScript.'}
          {outputTab === 'tests' && (
            <ul className="space-y-1.5">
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
