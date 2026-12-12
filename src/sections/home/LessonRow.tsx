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
}

export function LessonRow({
  trackSlug,
  lesson,
  status,
  bestQuizScore,
}: LessonRowProps) {
  return (
    <Link
      href={`/tracks/${trackSlug}/${lesson.id}`}
      className="flex h-[52px] items-center justify-between gap-3 px-4 transition-colors hover:bg-[var(--surface-hover)]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <StatusIndicator status={status} />
        <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
          {lesson.orderLabel}
        </span>
        <span className="truncate text-sm font-medium text-[var(--text)]">
          {lesson.title}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <span className="hidden font-mono text-xs text-[var(--text-muted)] tabular-nums sm:inline">
          {bestQuizScore !== null && bestQuizScore !== undefined
            ? `Quiz ${bestQuizScore}% · `
            : ''}
          {lesson.estimatedMinutes} phút
        </span>
        <ArrowRight size={15} strokeWidth={1.5} className="text-[var(--text-muted)]" />
      </div>
    </Link>
  );
}
