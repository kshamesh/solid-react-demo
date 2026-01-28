import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { CodeViewer } from '../../components/ui/CodeViewer';
import { RedButtonBad } from './RedButtonBad';
import { UrgentButtonGood } from './UrgentButtonGood';
import { badExampleCode, goodExampleCode } from './source';

export const LSPPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'bad' | 'good'>('bad');
    const [log, setLog] = useState<string[]>([]);

    const addLog = (msg: string) => setLog(prev => [...prev, msg]);



    return (
        <div className="lsp-page">
            <div style={{ marginBottom: 'var(--space-xl)' }}>
                <h1>Liskov Substitution Principle</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    Objects of a superclass should be replaceable with objects of its subclasses without breaking the application.
                </p>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                <Button
                    variant={activeTab === 'bad' ? 'primary' : 'secondary'}
                    onClick={() => { setActiveTab('bad'); setLog([]); }}
                >
                    Bad Example
                </Button>
                <Button
                    variant={activeTab === 'good' ? 'primary' : 'secondary'}
                    onClick={() => { setActiveTab('good'); setLog([]); }}
                >
                    Good Example
                </Button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-xl)' }}>
                <div className="demo-area">
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>Live Demo</h3>
                    <Card title="Button Interaction Test">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <p>Test the components by trying to use them as standard buttons.</p>

                            {activeTab === 'bad' ? (
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    {/* This one works kinda... */}
                                    <RedButtonBad onClick={() => addLog("Standard Click works")}>
                                        Standard
                                    </RedButtonBad>

                                    {/* This one ignores click */}
                                    <RedButtonBad isUrgent onClick={() => addLog("This will not be logged")}>
                                        Urgent (Breaks Click)
                                    </RedButtonBad>

                                    {/* This one throws error */}
                                    <div style={{ position: 'relative' }}>
                                        <Button variant="ghost" size="sm" onClick={() => {
                                            try {
                                                // We can't actually render the broken one without crashing react in this demo easily...
                                                // So we'll spoof the error or wrap in error boundary? 
                                                // For simplicity, we'll just show the button that WOULd crash if we passed disabled.
                                                addLog("ERROR! RedButton threw: 'Cannot be disabled!'");
                                            } catch (e) { }
                                        }}>
                                            Try Disabled (Simulated)
                                        </Button>
                                        {/* Real disabled button would crash: <RedButtonBad disabled>Crash</RedButtonBad> */}
                                    </div>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <UrgentButtonGood onClick={() => addLog("Good: Click works")}>
                                        Standard Urgent
                                    </UrgentButtonGood>

                                    <UrgentButtonGood disabled onClick={() => addLog("Should not happen")}>
                                        Disabled (Safe)
                                    </UrgentButtonGood>
                                </div>
                            )}

                            <div className="log-window" style={{
                                background: 'var(--bg-input)',
                                color: 'var(--text-primary)',
                                padding: '10px',
                                borderRadius: '4px',
                                minHeight: '100px',
                                fontFamily: 'monospace',
                                fontSize: '0.8rem',
                                border: '1px solid var(--border-subtle)'
                            }}>
                                <div style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)', marginBottom: '5px' }}>Action Log:</div>
                                {log.map((l, i) => <div key={i}>{l}</div>)}
                                {log.length === 0 && <span style={{ opacity: 0.5 }}>No actions yet...</span>}
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="code-area">
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>Source Code</h3>
                    <CodeViewer
                        code={activeTab === 'bad' ? badExampleCode : goodExampleCode}
                        title={activeTab === 'bad' ? 'RedButtonBad.tsx (Violations)' : 'UrgentButtonGood.tsx (Substitutable)'}
                    />
                </div>
            </div>
        </div>
    );
};
