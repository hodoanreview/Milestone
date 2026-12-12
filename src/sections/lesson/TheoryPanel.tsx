'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import { Lesson, PracticeMode } from '@/content/types';
import { LessonProgress } from '@/features/storage';
import { CodeExampleBlock } from './CodeExampleBlock';

interface TheoryPanelProps {
  trackSlug: string;
  lesson: Lesson;
  practiceMode: PracticeMode;
  highlightedSnippets: Record<string, string>;
  progress: LessonProgress | null;
  prevLessonId: string | null;
  nextLessonId: string | null;
  onTryInEditor: (code: string) => void;
  onMarkTheoryRead: () => void;
  onQuickMark: () => void;
}

export function TheoryPanel({
  trackSlug,
  lesson,
  practiceMode,
  highlightedSnippets,
  progress,
  prevLessonId,
  nextLessonId,
  onTryInEditor,
  onMarkTheoryRead,
  onQuickMark,
}: TheoryPanelProps) {
  return (
    <div className="mx-auto max-w-[65ch] space-y-6 pb-10 leading-7">
      <div>
        <p className="font-mono text-xs text-[var(--text-muted)]">
          Ngày {lesson.orderLabel} · {lesson.estimatedMinutes} phút · {lesson.quiz.length} câu hỏi
        </p>
        <h1 className="mt-1 text-xl font-semibold text-[var(--text)]">{lesson.title}</h1>
      </div>

      <div>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Mục tiêu bài học
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text)]">
          {lesson.objectives.map((obj, idx) => (
            <li key={idx}>{obj}</li>
          ))}
        </ul>
      </div>

      {lesson.sections.map((sec) => (
        <section key={sec.id} className="space-y-3">
          <h2 className="text-base font-semibold text-[var(--text)]">{sec.title}</h2>
          <p className="text-sm text-[var(--text)]">{sec.content}</p>

          {sec.codeExample && (
            <CodeExampleBlock
              code={sec.codeExample}
              highlightedHtml={highlightedSnippets[sec.id]}
              practiceMode={practiceMode}
              onTryInEditor={onTryInEditor}
            />
          )}

          {sec.explanation && (
            <p className="text-xs text-[var(--text-muted)]">{sec.explanation}</p>
          )}

          {sec.goodBadExample && (
            <div className="space-y-2.5 text-xs">
              <div className="border-l-2 border-[var(--success)] bg-[var(--surface)] py-2 pl-3 pr-2">
                <p className="mb-1 font-medium text-[var(--success)]">Nên dùng</p>
                <pre className="overflow-x-auto font-mono text-[var(--text)]">
                  {sec.goodBadExample.good}
                </pre>
              </div>
              <div className="border-l-2 border-[var(--error)] bg-[var(--surface)] py-2 pl-3 pr-2">
                <p className="mb-1 font-medium text-[var(--error)]">Tránh</p>
                <pre className="overflow-x-auto font-mono text-[var(--text)]">
                  {sec.goodBadExample.bad}
                </pre>
              </div>
              {sec.goodBadExample.note && (
                <p className="text-[var(--text-muted)]">{sec.goodBadExample.note}</p>
              )}
            </div>
          )}
        </section>
      ))}

      {lesson.exercise && (
        <section className="space-y-2 border-t border-[var(--border)] pt-4">
          <h2 className="text-base font-semibold text-[var(--text)]">
            Bài tập: {lesson.exercise.title}
          </h2>
          <p className="text-sm text-[var(--text)]">{lesson.exercise.instructions}</p>
          {lesson.exercise.hints.length > 0 && (
            <details className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs">
              <summary className="cursor-pointer font-medium text-[var(--text-muted)]">
                Xem gợi ý ({lesson.exercise.hints.length})
              </summary>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--text)]">
                {lesson.exercise.hints.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
        {prevLessonId ? (
          <Link
            href={`/tracks/${trackSlug}/${prevLessonId}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            <span>Bài trước</span>
          </Link>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-2">
          {lesson.allowQuickMark && progress?.status !== 'completed' && (
            <button
              type="button"
              onClick={onQuickMark}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
            >
              <CheckCircle2 size={14} strokeWidth={1.5} />
              <span>Đã nắm</span>
            </button>
          )}
          <button
            type="button"
            onClick={onMarkTheoryRead}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 text-xs font-medium ${
              progress?.theory_completed
                ? 'border border-[var(--success)] text-[var(--success)]'
                : 'bg-[var(--accent)] text-white hover:opacity-90'
            }`}
          >
            <Check size={14} strokeWidth={1.5} />
            <span>{progress?.theory_completed ? 'Đã đọc lý thuyết' : 'Đánh dấu đã đọc'}</span>
          </button>
        </div>

        {nextLessonId ? (
          <Link
            href={`/tracks/${trackSlug}/${nextLessonId}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
          >
            <span>Bài tiếp</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
