import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { CodeViewer } from '../../components/ui/CodeViewer';
import { NotificationBad } from './NotificationBad';
import { InfoNotification, ErrorNotification, SuccessNotification, PremiumNotification } from './NotificationExtensions';
import { badExampleCode, goodExampleCode } from './source';

export const OCPPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'bad' | 'good'>('bad');

    return (
        <div className="ocp-page">
            <div style={{ marginBottom: 'var(--space-xl)' }}>
                <h1>Open/Closed Principle</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    Software entities should be open for extension but closed for modification.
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
                    <Card title={activeTab === 'bad' ? "Rigid Notification System" : "Extensible Notification System"}>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            {activeTab === 'bad' ? (
                                <>
                                    <NotificationBad type="info" message="This is an info message" />
                                    <NotificationBad type="warning" message="This is a warning message" />
                                    <NotificationBad type="error" message="This is an error message" />
                                    <NotificationBad type="success" message="This is a success message" />
                                    <div style={{ marginTop: '10px', padding: '10px', border: '1px dashed var(--border-subtle)', color: 'var(--text-muted)' }}>
                                        * Want a 'Premium' notification? You have to edit the switch statement in NotificationBad.tsx.
                                    </div>
                                </>
                            ) : (
                                <>
                                    <InfoNotification message="This is an info message" />
                                    <ErrorNotification message="This is an error message" />
                                    <SuccessNotification message="This is a success message" />
                                    <PremiumNotification message="New 'Premium' type added without touching base code!" />
                                </>
                            )}
                        </div>
                    </Card>
                </div>

                <div className="code-area">
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>Source Code</h3>
                    <CodeViewer
                        code={activeTab === 'bad' ? badExampleCode : goodExampleCode}
                        title={activeTab === 'bad' ? 'NotificationBad.tsx' : 'Composition Pattern'}
                    />
                </div>
            </div>
        </div>
    );
};
