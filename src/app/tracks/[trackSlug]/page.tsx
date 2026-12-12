import { notFound } from 'next/navigation';
import { Topbar } from '@/components/layout/Topbar';
import { Footer } from '@/components/layout/Footer';
import { TrackDetailView } from '@/sections/track/TrackDetailView';
import { getAllTracks, getTrackBySlug } from '@/content/tracks';

export function generateStaticParams() {
  return getAllTracks().map((t) => ({ trackSlug: t.slug }));
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ trackSlug: string }>;
}) {
  const { trackSlug } = await params;
  const bundle = getTrackBySlug(trackSlug);
  if (!bundle) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)]">
      <Topbar />
      <TrackDetailView track={bundle.meta} lessons={bundle.lessons} />
      <Footer />
    </div>
  );
}
