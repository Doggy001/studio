import Image from 'next/image';
import Link from 'next/link';
import { Clock, Eye } from 'lucide-react';

import type { Video } from '@/lib/data';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <Link href={`/watch/${video.id}`} className="group block">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className="aspect-video overflow-hidden relative">
          <Image
            src={video.thumbnailUrl}
            alt={`Thumbnail for ${video.title}`}
            width={600}
            height={400}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={video.thumbnailHint}
          />
           <Badge className="absolute bottom-2 right-2 bg-black/70 text-white border-transparent">
             {video.duration}
            </Badge>
        </div>
        <CardHeader className="p-4">
          <Badge variant="secondary" className="w-fit mb-2">{video.category}</Badge>
          <CardTitle className="text-base font-bold leading-tight group-hover:text-primary">
            {video.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow text-sm text-muted-foreground flex items-center gap-4">
           <div className="flex items-center gap-1.5">
            <Eye className="h-4 w-4" />
            <span>{video.views}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{video.uploadedAt}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
