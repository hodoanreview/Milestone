import { notFound } from 'next/navigation';
import {
  getAllTracks,
  getLesson,
  getOrderedLessonIds,
  getTrackBySlug,
} from '@/content/tracks';
import { highlightTs } from '@/lib/highlight';
import { LessonWorkspace } from '@/sections/lesson/LessonWorkspace';

export function generateStaticParams() {
  const params: { trackSlug: string; lessonSlug: string }[] = [];
  for (const track of getAllTracks()) {
    for (const id of getOrderedLessonIds(track.slug)) {
      params.push({ trackSlug: track.slug, lessonSlug: id });
    }
  }
  return params;
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ trackSlug: string; lessonSlug: string }>;
}) {
  const { trackSlug, lessonSlug } = await params;
  const bundle = getTrackBySlug(trackSlug);
  const lesson = getLesson(trackSlug, lessonSlug);

  if (!bundle || !lesson) notFound();

  const orderedIds = getOrderedLessonIds(trackSlug);
  const idx = orderedIds.indexOf(lessonSlug);
  const prevLessonId = idx > 0 ? orderedIds[idx - 1] : null;
  const nextLessonId = idx >= 0 && idx < orderedIds.length - 1 ? orderedIds[idx + 1] : null;

  const highlightedSnippets: Record<string, string> = {};
  for (const sec of lesson.sections) {
    if (sec.codeExample) {
      highlightedSnippets[sec.id] = await highlightTs(sec.codeExample);
    }
  }

  const practiceMode = lesson.practiceMode ?? bundle.meta.defaultPracticeMode;

  return (
    <LessonWorkspace
      track={bundle.meta}
      lesson={lesson}
      practiceMode={practiceMode}
      highlightedSnippets={highlightedSnippets}
      prevLessonId={prevLessonId}
      nextLessonId={nextLessonId}
      totalLessons={orderedIds.length}
    />
  );
}
