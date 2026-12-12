'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { Lesson, TrackMeta } from '@/content/types';
import {
  LearningStoreData,
  LessonStatus,
  makeKey,
  readLocalStore,
} from '@/lib/storage/learning-repository';
import { StatusIcon } from './StatusIcon';

type FilterTab = 'all' | 'not_started' | 'needs_review' | 'completed';

interface TrackDetailViewProps {
  track: TrackMeta;
  lessons: Record<string, Lesson>;
}

export function TrackDetailView({ track, lessons }: TrackDetailViewProps) {
  const [store, setStore] = useState<LearningStoreData | null>(null);
  const [filter, setFilter] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setStore(readLocalStore());
  }, []);

  const tabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: 'Tất cả' },
    { id: 'not_started', label: 'Chưa học' },
    { id: 'needs_review', label: 'Cần ôn lại' },
    { id: 'completed', label: 'Đã xong' },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Lộ trình
        </Link>
        <span>/</span>
        <span className="text-[var(--text)]">{track.title}</span>
      </nav>

      <h1 className="text-xl font-semibold text-[var(--text)]">{track.title}</h1>
      <p className="mt-1 text-sm text-[var(--text-muted)]">{track.shortDescription}</p>

      {/* Thanh lọc Underline Tabs + Tìm kiếm */}
      <div className="mt-6 flex flex-col gap-3 border-b border-[var(--border)] pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`whitespace-nowrap border-b-2 pb-2 text-sm transition-colors ${
                filter === tab.id
                  ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search
            size={14}
            strokeWidth={1.5}
            className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài học..."
            className="h-9 w-full rounded-md border border-[var(--border)] bg-[var(--surface)] pr-3 pl-8 text-base text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:w-56 sm:text-sm"
          />
        </div>
      </div>

      {/* Danh sách bài học theo Modules */}
      <div className="mt-6 space-y-8">
        {track.modules.map((mod) => {
          const filteredIds = mod.lessonIds.filter((id) => {
            const lesson = lessons[id];
            if (!lesson) return false;
            const status: LessonStatus =
              store?.progress[makeKey(track.slug, id)]?.status ?? 'not_started';
            if (filter !== 'all' && status !== filter) return false;
            if (
              query.trim() &&
              !lesson.title.toLowerCase().includes(query.toLowerCase()) &&
              !lesson.orderLabel.includes(query.trim())
            ) {
              return false;
            }
            return true;
          });

          if (filteredIds.length === 0) return null;

          const completedInMod = mod.lessonIds.filter(
            (id) => store?.progress[makeKey(track.slug, id)]?.status === 'completed'
          ).length;

          return (
            <section key={mod.id}>
              <div className="mb-2 flex items-center justify-between px-1">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {mod.title}
                </h2>
                <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {completedInMod}/{mod.lessonIds.length}
                </span>
              </div>

              <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                {filteredIds.map((lessonId) => {
                  const lesson = lessons[lessonId];
                  const prog = store?.progress[makeKey(track.slug, lessonId)];
                  const status = prog?.status ?? 'not_started';
                  return (
                    <Link
                      key={lessonId}
                      href={`/tracks/${track.slug}/${lessonId}`}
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

                      <div className="flex shrink-0 items-center gap-4">
                        <span className="hidden font-mono text-xs text-[var(--text-muted)] tabular-nums sm:inline">
                          {prog?.best_quiz_score !== null && prog?.best_quiz_score !== undefined
                            ? `Quiz ${prog.best_quiz_score}% · `
                            : ''}
                          {lesson.estimatedMinutes} phút
                        </span>
                        <ArrowRight size={15} strokeWidth={1.5} className="text-[var(--text-muted)]" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
