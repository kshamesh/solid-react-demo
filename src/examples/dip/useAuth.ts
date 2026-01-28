import { useState } from 'react';

// GOOD: Abstraction.
// The UI component doesn't need to know HOW we login, just that we CAN login.
// This hook can be swapped out or its internal implementation changed 
// without breaking the UI.

// In a real app, this might come from a Context provider
// which is the ultimate form of Dependency Injection in React.

interface LoginService {
    login: (email: string, pass: string) => Promise<any>;
}

// Concrete implementation (could be passed in via props or context)
const realAuthService: LoginService = {
    login: async (_email, password) => {
        // Simulate network delay
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (password === 'secret') resolve({ token: 'abc-123', name: 'User' });
                else reject(new Error('Invalid credentials'));
            }, 1000);
        });
    }
};

export const useAuth = (service: LoginService = realAuthService) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [data, setData] = useState<any>(null);

    const login = async (email: string, pass: string) => {
        setLoading(true);
        setError('');
        try {
            const result = await service.login(email, pass);
            setData(result);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return { login, loading, error, data };
};
