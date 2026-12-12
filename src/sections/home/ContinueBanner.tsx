'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Lesson, TrackMeta } from '@/content/types';

interface ContinueBannerProps {
  track: TrackMeta;
  lesson?: Lesson;
  lessonId: string;
  completedCount: number;
  totalCount: number;
}

export function ContinueBanner({
  track,
  lesson,
  lessonId,
  completedCount,
  totalCount,
}: ContinueBannerProps) {
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section className="mb-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-[var(--text-muted)]">
            Đang học · {track.title}
          </p>
          <h1 className="mt-1 truncate text-2xl font-semibold text-[var(--text)] sm:text-[28px]">
            Ngày <span className="font-mono tabular-nums">{lesson?.orderLabel ?? '01'}</span> —{' '}
            {lesson?.title ?? ''}
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full bg-[var(--accent)] transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="font-mono text-sm text-[var(--text-muted)] tabular-nums">
              {completedCount}/{totalCount} bài ({pct}%)
            </span>
          </div>
        </div>

        <Link
          href={`/tracks/${track.slug}/${lessonId}`}
          className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
        >
          <span>Tiếp tục học</span>
          <ArrowRight size={16} strokeWidth={1.75} />
        </Link>
      </div>
    </section>
  );
}
