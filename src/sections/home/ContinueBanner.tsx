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
    <section className="mb-8 flex max-h-[110px] items-center justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-[var(--text)]">
          Đang học: {track.title} · Ngày{' '}
          <span className="font-mono tabular-nums">{lesson?.orderLabel ?? '01'}</span>{' '}
          — {lesson?.title ?? ''}
        </p>
        <div className="mt-2.5 flex items-center gap-3">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--border)]">
            <div
              className="h-full bg-[var(--accent)] transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
            {completedCount}/{totalCount} bài
          </span>
        </div>
      </div>
      <Link
        href={`/tracks/${track.slug}/${lessonId}`}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white hover:opacity-90"
      >
        <span>Tiếp tục học</span>
        <ArrowRight size={14} strokeWidth={1.5} />
      </Link>
    </section>
  );
}
