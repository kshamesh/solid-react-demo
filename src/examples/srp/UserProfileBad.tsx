import React, { useState, useEffect } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

// BAD: This component does EVERYTHING:
// 1. Fetches data
// 2. Manages complex form state
// 3. Handles business logic (validation)
// 4. Renders UI
export const UserProfileBad: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        bio: ''
    });
    const [errors, setErrors] = useState<any>({});

    // responsibility 1: Data Fetching
    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            const mockUser = {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
                bio: 'Full Stack Developer'
            };
            setUser(mockUser);
            setFormData(mockUser);
            setLoading(false);
        }, 1000);
    }, []);

    // Responsibility 2: Validation Logic
    const validate = () => {
        const newErrors: any = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email.includes('@')) newErrors.email = 'Invalid email';
        if (formData.bio.length < 10) newErrors.bio = 'Bio must be at least 10 chars';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Responsibility 3: Form Submission / Business Logic
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            // Simulate API update
            setLoading(true);
            setTimeout(() => {
                setUser({ ...user, ...formData });
                setIsEditing(false);
                setLoading(false);
                alert('User updated!');
            }, 1000);
        }
    };

    if (loading && !user) return <div>Loading...</div>;

    return (
        <Card title="User Profile (Bad Example)">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {!isEditing ? (
                    // Responsibility 4: Display/Render Logic
                    <div className="profile-view">
                        <div className="field">
                            <strong>Name:</strong> {user.name}
                        </div>
                        <div className="field">
                            <strong>Email:</strong> {user.email}
                        </div>
                        <div className="field">
                            <strong>Bio:</strong> {user.bio}
                        </div>
                        <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                className="input"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                style={{ width: '100%', padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'white' }}
                            />
                            {errors.name && <span style={{ color: 'red', fontSize: '12px' }}>{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                className="input"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                style={{ width: '100%', padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'white' }}
                            />
                            {errors.email && <span style={{ color: 'red', fontSize: '12px' }}>{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label>Bio</label>
                            <textarea
                                className="input"
                                value={formData.bio}
                                onChange={e => setFormData({ ...formData, bio: e.target.value })}
                                style={{ width: '100%', padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'white' }}
                            />
                            {errors.bio && <span style={{ color: 'red', fontSize: '12px' }}>{errors.bio}</span>}
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <Button type="submit" isLoading={loading}>Save</Button>
                            <Button type="button" variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                        </div>
                    </form>
                )}
            </div>
        </Card>
    );
};
