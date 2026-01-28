import React, { useState } from 'react';
import { UserProfileBad } from './UserProfileBad';
import { UserProfileGood } from './UserProfileGood';
import { CodeViewer } from '../../components/ui/CodeViewer';
import { Button } from '../../components/ui/Button';
import { badExampleCode, goodExampleCode } from './source';

export const SRPPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'bad' | 'good'>('bad');

    return (
        <div className="srp-page">
            <div style={{ marginBottom: 'var(--space-xl)' }}>
                <h1>Single Responsibility Principle</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    A component or module should have one, and only one, reason to change.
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
                    {activeTab === 'bad' ? <UserProfileBad /> : <UserProfileGood />}

                    <div style={{ marginTop: 'var(--space-lg)', padding: 'var(--space-md)', background: 'var(--bg-panel)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                        <h4 style={{ color: activeTab === 'bad' ? 'var(--accent-danger)' : 'var(--accent-success)' }}>
                            {activeTab === 'bad' ? 'Violation Analysis' : 'Solution Analysis'}
                        </h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 'var(--space-sm)' }}>
                            {activeTab === 'bad'
                                ? "The 'UserProfileBad' component handles data fetching, form state, validation, and presentation. If the API changes, it breaks. If the design changes, it breaks. It's fragile and hard to test."
                                : "Responsibilities are separated: 'useUser' handles data, 'UserForm' handles validation/input, and 'UserProfileDisplay' handles rendering. Each can be changed, tested, or reused independently."}
                        </p>
                    </div>
                </div>

                <div className="code-area">
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>Source Code</h3>
                    <CodeViewer
                        code={activeTab === 'bad' ? badExampleCode : goodExampleCode}
                        title={activeTab === 'bad' ? 'UserProfileBad.tsx' : 'Refactored Structure'}
                    />
                </div>
            </div>
        </div>
    );
};
