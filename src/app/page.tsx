import type { Metadata } from 'next';
import { VideoCard } from '@/components/video-card';
import { videos } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export const metadata: Metadata = {
  title: 'StreamVerse - Discover & Stream Videos',
  description: 'A modern video streaming platform built with Next.js.',
};

export default function Home({
  searchParams,
}: {
  searchParams?: {
    query?: string;
    category?: string;
  };
}) {
  const query = searchParams?.query?.toLowerCase() || '';
  const category = searchParams?.category || '';

  const filteredVideos = videos.filter((video) => {
    const matchesCategory = category ? video.category === category : true;
    const matchesQuery = query
      ? video.title.toLowerCase().includes(query) ||
        video.description.toLowerCase().includes(query) ||
        video.tags.some((tag) => tag.toLowerCase().includes(query))
      : true;
    return matchesCategory && matchesQuery;
  });

  return (
    <main className="flex-1">
      <div className="container max-w-screen-2xl px-4 md:px-6 py-6 lg:py-12">
        <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              {category ? `${category} Videos` : "Featured Videos"}
            </h1>
            <p className="text-muted-foreground mt-1">
              {category ? `Browse videos in the ${category} category.` : "Discover our curated collection of videos."}
            </p>
        </div>
        
        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <Alert>
            <Terminal className="h-4 w-4" />
            <AlertTitle>No Videos Found</AlertTitle>
            <AlertDescription>
              Your search for "{query}" {category && `in the ${category} category`} did not return any results. Try a different search.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </main>
  );
}
