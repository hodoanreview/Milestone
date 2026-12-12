'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, Trash2, Upload } from 'lucide-react';
import { Lesson, TrackMeta } from '@/content/types';
import {
  exportLearningData,
  importLearningData,
  LearningStoreData,
  makeKey,
  readLocalStore,
  resetAllLearningData,
} from '@/lib/storage/learning-repository';

interface ProgressDashboardProps {
  tracks: TrackMeta[];
  lessonsByTrack: Record<string, Record<string, Lesson>>;
}

export function ProgressDashboard({ tracks, lessonsByTrack }: ProgressDashboardProps) {
  const [store, setStore] = useState<LearningStoreData | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [resetText, setResetText] = useState('');
  const [showReset, setShowReset] = useState(false);

  useEffect(() => {
    setStore(readLocalStore());
  }, []);

  const visibleTracks =
    selectedTrack === 'all' ? tracks : tracks.filter((t) => t.slug === selectedTrack);

  const handleExport = () => {
    const data = exportLearningData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `devstudy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && importLearningData(reader.result)) {
        setStore(readLocalStore());
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (resetText !== 'RESET') return;
    resetAllLearningData();
    setStore(readLocalStore());
    setResetText('');
    setShowReset(false);
  };

  const statusColor = (status?: string) => {
    switch (status) {
      case 'completed':
        return 'bg-[var(--success)] border-[var(--success)] text-white';
      case 'needs_review':
        return 'bg-amber-500 border-amber-500 text-white';
      case 'in_progress':
        return 'bg-[var(--accent)] border-[var(--accent)] text-white';
      default:
        return 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)]';
    }
  };

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-[var(--text)]">Tiến độ &amp; Dữ liệu</h1>
        <select
          value={selectedTrack}
          onChange={(e) => setSelectedTrack(e.target.value)}
          className="h-9 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text)]"
        >
          <option value="all">Tất cả khóa học</option>
          {tracks.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      {/* Progress Matrix */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Lưới tiến độ bài học
        </h2>
        {visibleTracks.map((track) => {
          const allIds = track.modules.flatMap((m) => m.lessonIds);
          return (
            <div
              key={track.slug}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <p className="mb-3 text-sm font-medium text-[var(--text)]">{track.title}</p>
              <div className="flex flex-wrap gap-2">
                {allIds.map((id) => {
                  const lesson = lessonsByTrack[track.slug]?.[id];
                  const status = store?.progress[makeKey(track.slug, id)]?.status;
                  return (
                    <Link
                      key={id}
                      href={`/tracks/${track.slug}/${id}`}
                      title={lesson?.title ?? id}
                      className={`flex h-9 w-9 items-center justify-center rounded-md border font-mono text-xs tabular-nums transition-opacity hover:opacity-80 ${statusColor(
                        status
                      )}`}
                    >
                      {lesson?.orderLabel ?? id}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Quản lý dữ liệu */}
      <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Quản lý dữ liệu (LocalStorage)
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
          >
            <Download size={14} strokeWidth={1.5} />
            <span>Xuất JSON</span>
          </button>

          <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]">
            <Upload size={14} strokeWidth={1.5} />
            <span>Nhập JSON</span>
            <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
          </label>

          <button
            type="button"
            onClick={() => setShowReset((v) => !v)}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--error)]/40 px-3 text-xs font-medium text-[var(--error)] hover:bg-[var(--error)]/10"
          >
            <Trash2 size={14} strokeWidth={1.5} />
            <span>Đặt lại tiến độ</span>
          </button>
        </div>

        {showReset && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
            <input
              type="text"
              value={resetText}
              onChange={(e) => setResetText(e.target.value)}
              placeholder="Gõ RESET để xác nhận"
              className="h-9 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-xs text-[var(--text)]"
            />
            <button
              type="button"
              disabled={resetText !== 'RESET'}
              onClick={handleReset}
              className="h-9 rounded-md bg-[var(--error)] px-3 text-xs font-medium text-white disabled:opacity-40"
            >
              Xác nhận xóa
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
