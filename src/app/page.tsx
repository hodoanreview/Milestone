import { Topbar } from '@/components/layout/Topbar';
import { HomeDashboard } from '@/sections/home/HomeDashboard';
import { getAllTracks, getTrackBySlug } from '@/content/tracks';
import { Lesson } from '@/content/types';

export default function HomePage() {
  const tracks = getAllTracks();
  const lessonsByTrack: Record<string, Record<string, Lesson>> = {};
  for (const t of tracks) {
    const bundle = getTrackBySlug(t.slug);
    if (bundle) {
      lessonsByTrack[t.slug] = bundle.lessons;
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Topbar />
      <HomeDashboard tracks={tracks} lessonsByTrack={lessonsByTrack} />
    </div>
  );
}
