'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import { Lesson, PracticeMode } from '@/content/types';
import { LessonProgress } from '@/features/storage';
import { RichText } from '@/components/ui/RichText';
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
    <div className="flex min-h-full flex-col">
      <div className="mx-auto w-full max-w-[68ch] flex-1 space-y-7 pb-8 text-[16.5px] leading-[1.75] text-[var(--text-body)]">
        <div>
          <p className="font-mono text-sm text-[var(--text-muted)]">
            Ngày {lesson.orderLabel} · {lesson.estimatedMinutes} phút · {lesson.quiz.length} câu hỏi
          </p>
          <h1 className="mt-1.5 text-[28px] font-semibold leading-tight text-[var(--text)]">
            {lesson.title}
          </h1>
        </div>

        <div>
          <h2 className="mb-2.5 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Mục tiêu bài học
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            {lesson.objectives.map((obj, idx) => (
              <li key={idx}>
                <RichText text={obj} />
              </li>
            ))}
          </ul>
        </div>

        {lesson.sections.map((sec) => (
          <section key={sec.id} className="space-y-3.5">
            <h2 className="text-[22px] font-semibold leading-snug text-[var(--text)]">
              {sec.title}
            </h2>
            <p>
              <RichText text={sec.content} />
            </p>

            {sec.codeExample && (
              <CodeExampleBlock
                code={sec.codeExample}
                highlightedHtml={highlightedSnippets[sec.id]}
                practiceMode={practiceMode}
                onTryInEditor={onTryInEditor}
              />
            )}

            {sec.explanation && (
              <p className="text-sm text-[var(--text-muted)]">
                <RichText text={sec.explanation} />
              </p>
            )}

            {sec.goodBadExample && (
              <div className="space-y-3 text-[15px]">
                <div className="rounded-r-md border-l-[3px] border-[var(--success)] bg-[var(--success)]/10 py-3 pr-3 pl-4">
                  <p className="mb-1.5 text-sm font-semibold text-[var(--success)]">Nên dùng</p>
                  <pre className="overflow-x-auto font-mono leading-[1.65] text-[var(--text)]">
                    {sec.goodBadExample.good}
                  </pre>
                </div>
                <div className="rounded-r-md border-l-[3px] border-[var(--error)] bg-[var(--error)]/10 py-3 pr-3 pl-4">
                  <p className="mb-1.5 text-sm font-semibold text-[var(--error)]">Tránh</p>
                  <pre className="overflow-x-auto font-mono leading-[1.65] text-[var(--text)]">
                    {sec.goodBadExample.bad}
                  </pre>
                </div>
                {sec.goodBadExample.note && (
                  <p className="text-sm text-[var(--text-muted)]">
                    <RichText text={sec.goodBadExample.note} />
                  </p>
                )}
              </div>
            )}
          </section>
        ))}

        {lesson.exercise && (
          <section className="space-y-3 border-t border-[var(--border)] pt-5">
            <h2 className="text-[18px] font-semibold text-[var(--text)]">
              Bài tập: {lesson.exercise.title}
            </h2>
            <p>
              <RichText text={lesson.exercise.instructions} />
            </p>
            {lesson.exercise.hints.length > 0 && (
              <details className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm">
                <summary className="cursor-pointer font-medium text-[var(--text-muted)]">
                  Xem gợi ý ({lesson.exercise.hints.length})
                </summary>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[var(--text-body)]">
                  {lesson.exercise.hints.map((h, i) => (
                    <li key={i}>
                      <RichText text={h} />
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        )}
      </div>

      {/* Sticky bottom navigation */}
      <div className="sticky bottom-0 -mx-6 mt-auto border-t border-[var(--border)] bg-[var(--bg)]/95 px-6 py-3 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[68ch] flex-wrap items-center justify-between gap-2">
          {prevLessonId ? (
            <Link
              href={`/tracks/${trackSlug}/${prevLessonId}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
            >
              <ArrowLeft size={15} strokeWidth={1.5} />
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
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
              >
                <CheckCircle2 size={15} strokeWidth={1.5} />
                <span>Đã nắm</span>
              </button>
            )}
            <button
              type="button"
              onClick={onMarkTheoryRead}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 text-sm font-medium ${
                progress?.theory_completed
                  ? 'border border-[var(--success)] bg-[var(--success)]/10 text-[var(--success)]'
                  : 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]'
              }`}
            >
              <Check size={15} strokeWidth={1.5} />
              <span>{progress?.theory_completed ? 'Đã đọc lý thuyết' : 'Đánh dấu đã đọc'}</span>
            </button>
          </div>

          {nextLessonId ? (
            <Link
              href={`/tracks/${trackSlug}/${nextLessonId}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
            >
              <span>Bài tiếp</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
    </div>
  );
}
