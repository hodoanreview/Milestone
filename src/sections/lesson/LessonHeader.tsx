'use client';

import { Menu, RotateCcw } from 'lucide-react';
import { Lesson } from '@/content/types';
import { LessonProgress } from '@/features/storage';

interface LessonHeaderProps {
  lesson: Lesson;
  totalLessons: number;
  progress: LessonProgress | null;
  onOpenDrawer: () => void;
  onToggleReview: () => void;
}

export function LessonHeader({
  lesson,
  totalLessons,
  progress,
  onOpenDrawer,
  onToggleReview,
}: LessonHeaderProps) {
  const quizPassed =
    progress?.best_quiz_score !== null &&
    progress?.best_quiz_score !== undefined &&
    progress.best_quiz_score >= 80;

  return (
    <header className="flex h-[48px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenDrawer}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] px-2.5 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
        >
          <Menu size={14} strokeWidth={1.5} />
          <span className="font-mono tabular-nums">
            Ngày {lesson.orderLabel} / {totalLessons}
          </span>
        </button>
        <span className="hidden truncate text-sm font-medium text-[var(--text)] sm:inline">
          {lesson.title}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-2 text-xs text-[var(--text-muted)] md:flex">
          <span className={progress?.theory_completed ? 'text-[var(--success)]' : ''}>
            Lý thuyết
          </span>
          <span>·</span>
          {lesson.exercise && (
            <>
              <span className={progress?.exercise_passed ? 'text-[var(--success)]' : ''}>
                Thực hành
              </span>
              <span>·</span>
            </>
          )}
          <span className={quizPassed ? 'text-[var(--success)]' : ''}>Quiz</span>
        </div>

        <button
          type="button"
          onClick={onToggleReview}
          title="Đánh dấu Cần ôn lại"
          className={`inline-flex h-8 items-center gap-1 rounded-md border px-2.5 text-xs ${
            progress?.status === 'needs_review'
              ? 'border-amber-500 text-amber-500'
              : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <RotateCcw size={13} strokeWidth={1.5} />
          <span className="hidden sm:inline">Ôn lại</span>
        </button>
      </div>
    </header>
  );
}
