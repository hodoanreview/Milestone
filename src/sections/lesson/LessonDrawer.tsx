'use client';

import Link from 'next/link';
import { X } from 'lucide-react';
import { TrackMeta } from '@/content/types';
import { getLessonProgress, LessonProgress } from '@/features/storage';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

interface LessonDrawerProps {
  open: boolean;
  track: TrackMeta;
  currentLessonId: string;
  currentProgress: LessonProgress | null;
  onClose: () => void;
}

export function LessonDrawer({
  open,
  track,
  currentLessonId,
  currentProgress,
  onClose,
}: LessonDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--surface)]">
        <div className="flex h-[48px] items-center justify-between border-b border-[var(--border)] px-4">
          <Link
            href={`/tracks/${track.slug}`}
            className="text-sm font-semibold text-[var(--text)] hover:underline"
          >
            {track.title}
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {track.modules.map((mod) => (
            <div key={mod.id} className="mb-4">
              <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {mod.title}
              </p>
              <div className="space-y-0.5">
                {mod.lessonIds.map((id) => {
                  const active = id === currentLessonId;
                  const status = active
                    ? currentProgress?.status ?? 'not_started'
                    : getLessonProgress(track.slug, id).status;
                  return (
                    <Link
                      key={id}
                      href={`/tracks/${track.slug}/${id}`}
                      onClick={onClose}
                      className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs ${
                        active
                          ? 'bg-[var(--accent)]/10 font-medium text-[var(--accent)]'
                          : 'text-[var(--text)] hover:bg-[var(--surface-hover)]'
                      }`}
                    >
                      <StatusIndicator status={status} />
                      <span className="font-mono">{id}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
