import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { CodeViewer } from '../../components/ui/CodeViewer';
import { LoginFormBad } from './LoginFormBad';
import { LoginFormGood } from './LoginFormGood';
import { badExampleCode, goodExampleCode } from './source';

export const DIPPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'bad' | 'good'>('bad');

    return (
        <div className="dip-page">
            <div style={{ marginBottom: 'var(--space-xl)' }}>
                <h1>Dependency Inversion Principle</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    High-level modules should not depend on low-level modules. Both should depend on abstractions.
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

                    <Card title={activeTab === 'bad' ? "Direct Fetch Dependency" : "Auth Hook Abstraction"}>
                        <p style={{ marginBottom: '20px', fontSize: '0.9em', color: '#888' }}>
                            {activeTab === 'bad'
                                ? "This form tries to hit a real URL. Expect it to fail."
                                : "This form uses a service abstraction. It mocks success properly."}
                        </p>
                        {activeTab === 'bad' ? <LoginFormBad /> : <LoginFormGood />}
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
