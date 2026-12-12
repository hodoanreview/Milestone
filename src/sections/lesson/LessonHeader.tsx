'use client';

import { CheckCircle2, Circle, Menu, RotateCcw } from 'lucide-react';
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
  const theoryDone = Boolean(progress?.theory_completed);
  const exerciseDone = Boolean(progress?.exercise_passed);
  const quizDone =
    progress?.best_quiz_score !== null &&
    progress?.best_quiz_score !== undefined &&
    progress.best_quiz_score >= 80;

  return (
    <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenDrawer}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--border)] px-3 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
        >
          <Menu size={15} strokeWidth={1.5} />
          <span className="font-mono tabular-nums">
            Ngày {lesson.orderLabel} / {totalLessons}
          </span>
        </button>
        <span className="hidden truncate text-sm font-semibold text-[var(--text)] sm:inline">
          {lesson.title}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-3 text-sm md:flex">
          <span
            className={`inline-flex items-center gap-1.5 ${
              theoryDone ? 'text-[var(--success)]' : 'text-[var(--text-muted)]'
            }`}
          >
            {theoryDone ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            <span>1. Lý thuyết</span>
          </span>
          <span className="text-[var(--border)]">·</span>
          {lesson.exercise && (
            <>
              <span
                className={`inline-flex items-center gap-1.5 ${
                  exerciseDone ? 'text-[var(--success)]' : 'text-[var(--text-muted)]'
                }`}
              >
                {exerciseDone ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                <span>2. Thực hành</span>
              </span>
              <span className="text-[var(--border)]">·</span>
            </>
          )}
          <span
            className={`inline-flex items-center gap-1.5 ${
              quizDone ? 'text-[var(--success)]' : 'text-[var(--text-muted)]'
            }`}
          >
            {quizDone ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            <span>{lesson.exercise ? '3. Quiz' : '2. Quiz'}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleReview}
          title="Đánh dấu Cần ôn lại"
          className={`inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm ${
            progress?.status === 'needs_review'
              ? 'border-[var(--warning)] bg-[var(--warning)]/10 text-[var(--warning)]'
              : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <RotateCcw size={14} strokeWidth={1.5} />
          <span className="hidden sm:inline">Ôn lại</span>
        </button>
      </div>
    </header>
  );
}
