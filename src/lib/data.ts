import { PlaceHolderImages } from './placeholder-images';
import type { ImagePlaceholder } from './placeholder-images';


const getImageUrl = (id: string): string => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  return image ? image.imageUrl : 'https://picsum.photos/seed/error/600/400';
};
const getImageHint = (id: string): string => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  return image ? image.imageHint : 'placeholder';
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  thumbnailHint: string;
  videoUrl: string;
  category: string;
  tags: string[];
  duration: string;
  views: string;
  uploadedAt: string;
}

export const videos: Video[] = [
  {
    id: '1',
    title: 'The Future of AI',
    description: 'A deep dive into the future of artificial intelligence, exploring advancements in machine learning, neural networks, and their impact on society.',
    thumbnailUrl: getImageUrl('video-thumb-2'),
    thumbnailHint: getImageHint('video-thumb-2'),
    videoUrl: '/videos/placeholder.mp4',
    category: 'Technology',
    tags: ['AI', 'Machine Learning', 'Future Tech'],
    duration: '12:34',
    views: '1.2M',
    uploadedAt: '2 weeks ago',
  },
  {
    id: '2',
    title: 'Mastering React in 2024',
    description: 'A comprehensive guide to mastering React, covering hooks, state management, and the new features in the latest version.',
    thumbnailUrl: getImageUrl('video-thumb-5'),
    thumbnailHint: getImageHint('video-thumb-5'),
    videoUrl: '/videos/placeholder.mp4',
    category: 'Programming',
    tags: ['React', 'JavaScript', 'Web Development'],
    duration: '45:12',
    views: '890K',
    uploadedAt: '1 month ago',
  },
  {
    id: '3',
    title: 'Secrets of the Cosmos',
    description: 'Journey through the cosmos and uncover the secrets of black holes, distant galaxies, and the origins of the universe.',
    thumbnailUrl: getImageUrl('video-thumb-1'),
    thumbnailHint: getImageHint('video-thumb-1'),
    videoUrl: '/videos/placeholder.mp4',
    category: 'Science',
    tags: ['Space', 'Astronomy', 'Cosmology'],
    duration: '22:05',
    views: '3.5M',
    uploadedAt: '3 days ago',
  },
  {
    id: '4',
    title: 'Ultimate Productivity Hacks',
    description: 'Learn the best productivity hacks to manage your time effectively, stay focused, and achieve your goals.',
    thumbnailUrl: getImageUrl('video-thumb-4'),
    thumbnailHint: getImageHint('video-thumb-4'),
    videoUrl: '/videos/placeholder.mp4',
    category: 'Self-Improvement',
    tags: ['Productivity', 'Life Hacks', 'Motivation'],
    duration: '08:59',
    views: '550K',
    uploadedAt: '1 week ago',
  },
  {
    id: '5',
    title: 'Exploring the Alps',
    description: 'A breathtaking cinematic journey through the stunning landscapes of the Swiss Alps, from majestic peaks to serene valleys.',
    thumbnailUrl: getImageUrl('video-thumb-3'),
    thumbnailHint: getImageHint('video-thumb-3'),
    videoUrl: '/videos/placeholder.mp4',
    category: 'Travel',
    tags: ['Alps', 'Switzerland', 'Nature', 'Hiking'],
    duration: '15:20',
    views: '780K',
    uploadedAt: '5 days ago',
  },
  {
    id: '6',
    title: 'Building a High-Performance PC',
    description: 'A step-by-step guide to building your own high-performance PC, from selecting components to assembly and setup.',
    thumbnailUrl: getImageUrl('video-thumb-4'),
    thumbnailHint: getImageHint('video-thumb-4'),
    videoUrl: '/videos/placeholder.mp4',
    category: 'Technology',
    tags: ['PC Building', 'Hardware', 'Gaming'],
    duration: '35:48',
    views: '1.1M',
    uploadedAt: '3 weeks ago',
  },
    {
    id: '7',
    title: 'The Art of Minimalist Design',
    description: 'Discover the principles of minimalist design and how to apply them to create clean, elegant, and functional user interfaces.',
    thumbnailUrl: getImageUrl('video-thumb-1'),
    thumbnailHint: getImageHint('video-thumb-1'),
    videoUrl: '/videos/placeholder.mp4',
    category: 'Design',
    tags: ['UI/UX', 'Minimalism', 'Web Design'],
    duration: '18:15',
    views: '450K',
    uploadedAt: '1 month ago',
  },
  {
    id: '8',
    title: 'Racing Legends: The History of F1',
    description: 'A thrilling look back at the history of Formula 1, from its early days to the modern era of high-tech racing.',
    thumbnailUrl: getImageUrl('video-thumb-6'),
    thumbnailHint: getImageHint('video-thumb-6'),
    videoUrl: '/videos/placeholder.mp4',
    category: 'Sports',
    tags: ['F1', 'Racing', 'Motorsport'],
    duration: '28:40',
    views: '2.3M',
    uploadedAt: '2 months ago',
  }
];

export const categories = [...new Set(videos.map((video) => video.category))].sort();

export const videoPlayerImage = {
    url: getImageUrl('video-player-placeholder'),
    hint: getImageHint('video-player-placeholder'),
}
