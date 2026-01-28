import React from 'react';

// GOOD: This component defines EXACTLY what it needs.
// It doesn't care if the data comes from a Video, a Stream, a Podcast, or a Blog Post.
// Clients are responsible for mapping their data to this interface.

interface ThumbnailProps {
    imageUrl: string;
    title: string;
    duration?: number; // Optional
}

export const ThumbnailGood: React.FC<ThumbnailProps> = ({ imageUrl, title, duration }) => {
    return (
        <div style={{ width: '200px', cursor: 'pointer' }}>
            <img
                src={imageUrl}
                alt={title}
                style={{ width: '100%', borderRadius: '4px' }}
            />
            <div style={{ marginTop: '5px' }}>
                <p style={{ fontWeight: 'bold', margin: 0 }}>{title}</p>
                <span style={{ fontSize: '0.8rem', color: '#888' }}>
                    {duration ? `${Math.floor(duration / 60)} mins` : 'Live'}
                </span>
            </div>
        </div>
    );
};
