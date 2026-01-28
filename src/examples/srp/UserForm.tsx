import React, { useState } from 'react';
import { Button } from '../../components/ui/Button';
import type { User } from './useUser';

interface UserFormProps {
    initialData: User;
    onSubmit: (data: User) => Promise<void>;
    onCancel: () => void;
}

// Responsibility: Form State & Validation
export const UserForm: React.FC<UserFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState<User>(initialData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email.includes('@')) newErrors.email = 'Invalid email';
        if (formData.bio.length < 10) newErrors.bio = 'Bio must be at least 10 chars';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);
            await onSubmit(formData);
            setIsSubmitting(false);
        }
    };

    return (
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
                <Button type="submit" isLoading={isSubmitting}>Save Changes</Button>
                <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
            </div>
        </form>
    );
};
