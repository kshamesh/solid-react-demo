export interface Video {
    id: string;
    title: string;
    duration: number;
    coverUrl: string;
    // ... huge list of unneeded properties for a thumbnail
    authorId: string;
    authorName: string;
    uploadDate: string;
    description: string;
    tags: string[];
    views: number;
    likes: number;
    isLive: boolean;
    format: 'mp4' | 'mkv';
    bitrate: number;
    // ... and 50 more properties
}
