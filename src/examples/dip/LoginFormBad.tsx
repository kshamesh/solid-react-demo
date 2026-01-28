import React, { useState } from 'react';
import { Button } from '../../components/ui/Button';

// BAD: This component depends on a concrete low-level connection (fetch).
// We cannot easily test this without mocking the global fetch.
// We cannot reuse this form for a different endpoint.
export const LoginFormBad: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // VIOLATION: Hardcoded dependency on specific API and fetch implementation
            const response = await fetch('https://api.example.com/login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            alert('Logged in: ' + JSON.stringify(data));
        } catch (err: any) {
            alert('Error: ' + err.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
                className="input"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{ padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'white' }}
            />
            <input
                className="input"
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'white' }}
            />
            <Button type="submit">Login (Direct Fetch)</Button>
        </form>
    );
};
