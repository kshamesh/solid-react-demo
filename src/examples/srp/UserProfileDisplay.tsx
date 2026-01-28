import React from 'react';
import { Button } from '../../components/ui/Button';
import type { User } from './useUser';

interface UserProfileDisplayProps {
    user: User;
    onEdit: () => void;
}

// Responsibility: Pure UI Rendering of the User Profile
export const UserProfileDisplay: React.FC<UserProfileDisplayProps> = ({ user, onEdit }) => {
    return (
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
            <div style={{ marginTop: '1rem' }}>
                <Button onClick={onEdit}>Edit Profile</Button>
            </div>
        </div>
    );
};
