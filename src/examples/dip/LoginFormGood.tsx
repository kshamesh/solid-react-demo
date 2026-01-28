import React, { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { useAuth } from './useAuth';

export const LoginFormGood: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Dependencies are injected (in this case via default params of the hook, 
    // but could be from Context like `useContext(AuthContext)`).
    const { login, loading, error, data } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await login(email, password);
    };

    if (data) {
        return (
            <div style={{ padding: '20px', background: 'var(--bg-panel)', borderRadius: '4px' }}>
                <h3 style={{ color: 'var(--accent-success)' }}>Success!</h3>
                <p>Logged in as: {data.name}</p>
                <Button variant="ghost" onClick={() => window.location.reload()}>Reset</Button>
            </div>
        );
    }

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
                placeholder="Password (try 'secret')"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'white' }}
            />
            {error && <div style={{ color: 'var(--accent-danger)', fontSize: '0.9em' }}>{error}</div>}

            <Button type="submit" isLoading={loading}>Login (Via Abstraction)</Button>
        </form>
    );
};
