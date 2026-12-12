'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Lesson } from '@/content/types';
import { LessonStatus } from '@/features/storage';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

interface LessonRowProps {
  trackSlug: string;
  lesson: Lesson;
  status: LessonStatus;
  bestQuizScore?: number | null;
  timeline?: boolean;
  isLast?: boolean;
}

export function LessonRow({
  trackSlug,
  lesson,
  status,
  bestQuizScore,
  timeline = false,
  isLast = false,
}: LessonRowProps) {
  return (
    <Link
      href={`/tracks/${trackSlug}/${lesson.id}`}
      className="relative flex min-h-[64px] items-center justify-between gap-4 px-5 py-3 transition-colors hover:bg-[var(--surface-hover)]"
    >
      {timeline && !isLast && (
        <span
          aria-hidden="true"
          className="absolute top-[42px] bottom-[-18px] left-[27px] w-px bg-[var(--border)]"
        />
      )}

      <div className="flex min-w-0 items-center gap-3.5">
        <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface)]">
          <StatusIndicator status={status} />
        </span>
        <span className="font-mono text-sm text-[var(--text-muted)] tabular-nums">
          {lesson.orderLabel}
        </span>
        <span className="truncate text-base font-semibold text-[var(--text)]">
          {lesson.title}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <span className="hidden font-mono text-sm text-[var(--text-muted)] tabular-nums sm:inline">
          {bestQuizScore !== null && bestQuizScore !== undefined
            ? `Quiz ${bestQuizScore}% · `
            : ''}
          {lesson.estimatedMinutes} phút
        </span>
        <ArrowRight size={16} strokeWidth={1.5} className="text-[var(--text-muted)]" />
      </div>
    </Link>
  );
}
