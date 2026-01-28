import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { CodeViewer } from '../../components/ui/CodeViewer';
import { ThumbnailBad } from './ThumbnailBad';
import { ThumbnailGood } from './ThumbnailGood';
import { badExampleCode, goodExampleCode } from './source';
import type { Video } from './types';

const mockVideo: Video = {
    id: 'v1',
    title: 'Understanding SOLID',
    duration: 1200,
    coverUrl: 'https://placehold.co/600x400/161b22/FFF?text=Video',
    authorId: 'a1',
    authorName: 'John',
    uploadDate: '2025-01-01',
    description: '...',
    tags: [],
    views: 100,
    likes: 10,
    isLive: false,
    format: 'mp4',
    bitrate: 5000
};

const mockStream = {
    id: 's1',
    title: 'Live Coding Session',
    thumbnail: 'https://placehold.co/600x400/238636/FFF?text=Stream',
    viewerCount: 500
};

export const ISPPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'bad' | 'good'>('bad');

    return (
        <div className="isp-page">
            <div style={{ marginBottom: 'var(--space-xl)' }}>
                <h1>Interface Segregation Principle</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    Clients should not be forced to depend on interfaces they do not use.
                </p>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                <Button
                    variant={activeTab === 'bad' ? 'primary' : 'secondary'}
                    onClick={() => setActiveTab('bad')}
                >
                    Bad Example
                </Button>
                <Button
                    variant={activeTab === 'good' ? 'primary' : 'secondary'}
                    onClick={() => setActiveTab('good')}
                >
                    Good Example
                </Button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-xl)' }}>
                <div className="demo-area">
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>Live Demo</h3>

                    <Card title={activeTab === 'bad' ? "Coupled to Video Interface" : "Decoupled Interface"}>
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                            {activeTab === 'bad' ? (
                                <div>
                                    <h4 style={{ marginBottom: '10px' }}>Video Object</h4>
                                    <ThumbnailBad video={mockVideo} />

                                    <div style={{ marginTop: '20px', padding: '10px', border: '1px border var(--border-subtle)', color: 'var(--text-muted)' }}>
                                        <p>We cannot render the 'Live Stream' object here because it's not a 'Video'.</p>
                                        <pre style={{ fontSize: '0.7em' }}>Error: Property 'duration' is missing...</pre>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div>
                                        <h4 style={{ marginBottom: '10px' }}>From Video Object</h4>
                                        <ThumbnailGood
                                            imageUrl={mockVideo.coverUrl}
                                            title={mockVideo.title}
                                            duration={mockVideo.duration}
                                        />
                                    </div>
                                    <div>
                                        <h4 style={{ marginBottom: '10px' }}>From Stream Object</h4>
                                        <ThumbnailGood
                                            imageUrl={mockStream.thumbnail}
                                            title={mockStream.title}
                                        // duration is optional, safe to omit
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    </Card>
                </div>

                <div className="code-area">
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>Source Code</h3>
                    <CodeViewer
                        code={activeTab === 'bad' ? badExampleCode : goodExampleCode}
                        title="Comparison"
                    />
                </div>
            </div>
        </div>
    );
};
