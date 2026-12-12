'use client';

import { CheckCircle2, Circle, Clock, RotateCcw } from 'lucide-react';
import { LessonStatus } from '@/lib/storage/learning-repository';

export function StatusIcon({ status }: { status: LessonStatus }) {
  switch (status) {
    case 'completed':
      return <CheckCircle2 size={16} strokeWidth={1.5} className="shrink-0 text-[var(--success)]" />;
    case 'needs_review':
      return <RotateCcw size={16} strokeWidth={1.5} className="shrink-0 text-amber-500" />;
    case 'in_progress':
      return <Clock size={16} strokeWidth={1.5} className="shrink-0 text-[var(--accent)]" />;
    default:
      return <Circle size={16} strokeWidth={1.5} className="shrink-0 text-[var(--text-muted)]" />;
  }
}
