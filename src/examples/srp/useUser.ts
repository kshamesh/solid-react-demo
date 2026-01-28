import { useState, useEffect } from 'react';

export interface User {
    id: number;
    name: string;
    email: string;
    bio: string;
}

// Responsibility: Data Fetching & State Management
export const useUser = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API fetch
        const fetchUser = async () => {
            setLoading(true);
            setTimeout(() => {
                setUser({
                    id: 1,
                    name: 'Jane Doe',
                    email: 'jane@example.com',
                    bio: 'Frontend Engineer'
                });
                setLoading(false);
            }, 1000);
        };
        fetchUser();
    }, []);

    const updateUser = async (updatedUser: User) => {
        setLoading(true);
        // Simulate API update
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                setUser(updatedUser);
                setLoading(false);
                resolve();
            }, 1000);
        });
    };

    return { user, loading, updateUser };
};
