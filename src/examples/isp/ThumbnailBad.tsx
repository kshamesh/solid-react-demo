import React from 'react';
import type { Video } from './types';

// BAD: This component depends on the ENTIRE Video interface.
// If we want to use this for a 'Stream' or 'Ad' that has a coverUrl and title,
// we can't because it forces us to pass a 'Video' object.
interface ThumbnailProps {
    video: Video;
}

export const ThumbnailBad: React.FC<ThumbnailProps> = ({ video }) => {
    return (
        <div style={{ width: '200px', cursor: 'pointer' }}>
            <img
                src={video.coverUrl}
                alt={video.title}
                style={{ width: '100%', borderRadius: '4px' }}
            />
            <div style={{ marginTop: '5px' }}>
                <p style={{ fontWeight: 'bold', margin: 0 }}>{video.title}</p>
                <span style={{ fontSize: '0.8rem', color: '#888' }}>{Math.floor(video.duration / 60)} mins</span>
            </div>
        </div>
    );
};
