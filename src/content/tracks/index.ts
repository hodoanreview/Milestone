import { TrackMeta, Lesson } from '@/content/types';
import { typescript30Meta, typescript30Lessons } from './typescript-30/meta';

export interface TrackBundle {
  meta: TrackMeta;
  lessons: Record<string, Lesson>;
}

const TRACKS: Record<string, TrackBundle> = {
  'typescript-30': {
    meta: typescript30Meta,
    lessons: typescript30Lessons,
  },
};

export function getAllTracks(): TrackMeta[] {
  return Object.values(TRACKS).map((t) => t.meta);
}

export function getTrackBySlug(slug: string): TrackBundle | undefined {
  return TRACKS[slug];
}

export function getLesson(trackSlug: string, lessonId: string): Lesson | undefined {
  return TRACKS[trackSlug]?.lessons[lessonId];
}

export function getOrderedLessonIds(trackSlug: string): string[] {
  const track = TRACKS[trackSlug];
  if (!track) return [];
  return track.meta.modules.flatMap((m) => m.lessonIds);
}
