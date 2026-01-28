import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Intro: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1>Welcome to the SOLID React Demo</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: 'var(--space-xl)' }}>
                This application demonstrates how to apply SOLID principles to React applications
                to create more maintainable, scalable, and robust code.
            </p>

            <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
                <Card title="How to use this demo">
                    <p style={{ marginBottom: 'var(--space-md)' }}>
                        Navigate through each principle using the sidebar. Each section acts as a self-contained
                        module demonstrating a specific principle interactively.
                    </p>
                    <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                        <li><strong>Bad Example:</strong> Shows common anti-patterns and violations.</li>
                        <li><strong>Good Example:</strong> Shows the refactored, SOLID-compliant approach.</li>
                        <li><strong>Explanation:</strong> Breakdowns of why the change matters.</li>
                    </ul>
                </Card>

                <Card title="What are SOLID Principles?">
                    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '10px' }}>
                        <li><strong>S</strong> - Single Responsibility Principle</li>
                        <li><strong>O</strong> - Open/Closed Principle</li>
                        <li><strong>L</strong> - Liskov Substitution Principle</li>
                        <li><strong>I</strong> - Interface Segregation Principle</li>
                        <li><strong>D</strong> - Dependency Inversion Principle</li>
                    </ul>
                </Card>

                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--space-md)' }}>
                    <Button size="lg" icon={<ArrowRight size={20} />} onClick={() => navigate('/srp')}>
                        Start Learning
                    </Button>
                </div>
            </div>
        </div>
    );
};
