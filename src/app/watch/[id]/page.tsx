import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, Eye, Tag, Calendar, Clapperboard } from 'lucide-react';

import { videos, videoPlayerImage } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { VideoCard } from '@/components/video-card';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const video = videos.find((v) => v.id === params.id);

  if (!video) {
    return {
      title: 'Video Not Found',
    };
  }

  return {
    title: `${video.title} | StreamVerse`,
    description: video.description,
  };
}

export default function WatchPage({ params }: { params: { id:string } }) {
  const video = videos.find((v) => v.id === params.id);

  if (!video) {
    notFound();
  }

  const relatedVideos = videos
    .filter((v) => v.category === video.category && v.id !== video.id)
    .slice(0, 4);

  return (
    <main className="flex-1">
      <div className="container max-w-screen-2xl mx-auto py-6 lg:py-10">
        <div className="grid lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-2 xl:col-span-3">
            <div className="aspect-video rounded-lg overflow-hidden bg-black mb-4 shadow-lg ring-1 ring-black/5">
              <Image
                  src={videoPlayerImage.url}
                  alt="Video player placeholder"
                  width={1280}
                  height={720}
                  className="w-full h-full object-cover"
                  data-ai-hint={videoPlayerImage.hint}
                  priority
              />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold font-headline mb-2">{video.title}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1.5">
                <Clapperboard className="h-4 w-4" />
                <span>{video.category}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" />
                <span>{video.views} views</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{video.uploadedAt}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{video.duration}</span>
              </div>
            </div>
            <Separator className="my-4" />
            <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/80 mb-6">
              <p>{video.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {video.tags.map((tag) => (
                <Badge key={tag} variant="outline" asChild>
                  <Link href={`/?query=${encodeURIComponent(tag)}`}>
                    <Tag className="h-3 w-3 mr-1.5" />
                    {tag}
                  </Link>
                </Badge>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-1 xl:col-span-1">
            <h2 className="text-xl font-bold font-headline mb-4">Related Videos</h2>
            <div className="flex flex-col gap-4">
              {relatedVideos.length > 0 ? (
                relatedVideos.map((relatedVideo) => (
                  <VideoCard key={relatedVideo.id} video={relatedVideo} />
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No related videos found.</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
