export const badExampleCode = `// ThumbnailBad.tsx
interface Video {
  id: string; title: string; duration: number; coverUrl: string;
  author: string; description: string; tags: string[];
  // ... 50 other fields
}

// VIOLATION: Component demands a full 'Video' object 
// just to render a title and image.
export const ThumbnailBad = ({ video }: { video: Video }) => (
  <div>
    <img src={video.coverUrl} />
    <p>{video.title}</p>
  </div>
);`;

export const goodExampleCode = `// ThumbnailGood.tsx
// GOOD: Component defines its own lean interface.
interface ThumbnailProps {
  imageUrl: string;
  title: string;
  duration?: number;
}

export const ThumbnailGood = ({ imageUrl, title, duration }: ThumbnailProps) => (
  <div>
    <img src={imageUrl} />
    <p>{title}</p>
    <span>{duration}</span>
  </div>
);

// Usage:
// <ThumbnailGood 
//   imageUrl={video.coverUrl} 
//   title={video.title} 
//   duration={video.duration} 
// />`;
