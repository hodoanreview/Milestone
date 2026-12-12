'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TrackMeta, Lesson } from '@/content/types';
import {
  LearningStoreData,
  makeKey,
  readLocalStore,
} from '@/lib/storage/learning-repository';
import { StatusIcon } from './StatusIcon';

interface HomeDashboardProps {
  tracks: TrackMeta[];
  lessonsByTrack: Record<string, Record<string, Lesson>>;
}

export function HomeDashboard({ tracks, lessonsByTrack }: HomeDashboardProps) {
  const [store, setStore] = useState<LearningStoreData | null>(null);

  useEffect(() => {
    setStore(readLocalStore());
  }, []);

  // Tìm bài học đang dở gần nhất hoặc bài đầu tiên
  let continueTrack = tracks[0];
  let continueLessonId = continueTrack?.modules[0]?.lessonIds[0] ?? 'day-01';
  let latestTime = 0;

  if (store) {
    for (const p of Object.values(store.progress)) {
      if (p.status === 'in_progress' || p.status === 'needs_review') {
        const t = new Date(p.updated_at).getTime();
        if (t > latestTime) {
          latestTime = t;
          const foundTrack = tracks.find((tr) => tr.slug === p.track_slug);
          if (foundTrack) {
            continueTrack = foundTrack;
            continueLessonId = p.lesson_id;
          }
        }
      }
    }
  }

  const continueLesson =
    lessonsByTrack[continueTrack.slug]?.[continueLessonId];

  const getTrackStats = (track: TrackMeta) => {
    const allIds = track.modules.flatMap((m) => m.lessonIds);
    const completed = allIds.filter(
      (id) => store?.progress[makeKey(track.slug, id)]?.status === 'completed'
    ).length;
    return { total: allIds.length, completed };
  };

  const continueStats = getTrackStats(continueTrack);
  const continuePct =
    continueStats.total > 0
      ? Math.round((continueStats.completed / continueStats.total) * 100)
      : 0;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Khối Tiếp tục học (1 dải ngang cao tối đa 110px) */}
      <section className="mb-8 flex max-h-[110px] items-center justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-[var(--text)]">
            Đang học: {continueTrack.title} · Ngày{' '}
            <span className="font-mono tabular-nums">
              {continueLesson?.orderLabel ?? '01'}
            </span>{' '}
            — {continueLesson?.title ?? ''}
          </p>
          <div className="mt-2.5 flex items-center gap-3">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full bg-[var(--accent)] transition-all"
                style={{ width: `${continuePct}%` }}
              />
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {continueStats.completed}/{continueStats.total} bài
            </span>
          </div>
        </div>
        <Link
          href={`/tracks/${continueTrack.slug}/${continueLessonId}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white hover:opacity-90"
        >
          <span>Tiếp tục học</span>
          <ArrowRight size={14} strokeWidth={1.5} />
        </Link>
      </section>

      {/* Danh sách Lộ trình */}
      <section className="mb-8">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Lộ trình học tập
        </h2>
        <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
          {tracks.map((track) => {
            const { total, completed } = getTrackStats(track);
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
            return (
              <Link
                key={track.slug}
                href={`/tracks/${track.slug}`}
                className="flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-[var(--surface-hover)]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-[var(--text)]">
                      {track.title}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                      {completed}/{total}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                    {track.shortDescription}
                  </p>
                </div>
                <div className="hidden w-28 items-center gap-2 sm:flex">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--border)]">
                    <div
                      className="h-full bg-[var(--accent)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <ArrowRight size={16} strokeWidth={1.5} className="shrink-0 text-[var(--text-muted)]" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Tối ưu UX khi mới có 1 khóa: hiển thị luôn Syllabus bên dưới */}
      {tracks.length === 1 && (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Danh sách bài học · {tracks[0].title}
            </h2>
            <Link
              href={`/tracks/${tracks[0].slug}`}
              className="text-xs text-[var(--accent)] hover:underline"
            >
              Xem bộ lọc chi tiết →
            </Link>
          </div>
          <div className="space-y-6">
            {tracks[0].modules.map((mod) => (
              <div key={mod.id}>
                <div className="mb-2 flex items-center justify-between px-1">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {mod.title}
                  </h3>
                </div>
                <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                  {mod.lessonIds.map((lessonId) => {
                    const lesson = lessonsByTrack[tracks[0].slug]?.[lessonId];
                    if (!lesson) return null;
                    const status =
                      store?.progress[makeKey(tracks[0].slug, lessonId)]?.status ??
                      'not_started';
                    return (
                      <Link
                        key={lessonId}
                        href={`/tracks/${tracks[0].slug}/${lessonId}`}
                        className="flex h-[52px] items-center justify-between gap-3 px-4 transition-colors hover:bg-[var(--surface-hover)]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <StatusIcon status={status} />
                          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                            {lesson.orderLabel}
                          </span>
                          <span className="truncate text-sm font-medium text-[var(--text)]">
                            {lesson.title}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span className="hidden font-mono text-xs text-[var(--text-muted)] tabular-nums sm:inline">
                            {lesson.estimatedMinutes} phút
                          </span>
                          <ArrowRight size={15} strokeWidth={1.5} className="text-[var(--text-muted)]" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
