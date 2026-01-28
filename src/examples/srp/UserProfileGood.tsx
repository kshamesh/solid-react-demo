import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useUser } from './useUser';
import { UserProfileDisplay } from './UserProfileDisplay';
import { UserForm } from './UserForm';

// Responsibility: Composition / Wiring
export const UserProfileGood: React.FC = () => {
    const { user, loading, updateUser } = useUser();
    const [isEditing, setIsEditing] = useState(false);

    if (loading || !user) return <div>Loading...</div>;

    return (
        <Card title="User Profile (Good Example)">
            {!isEditing ? (
                <UserProfileDisplay
                    user={user}
                    onEdit={() => setIsEditing(true)}
                />
            ) : (
                <UserForm
                    initialData={user}
                    onSubmit={async (data) => {
                        await updateUser(data);
                        setIsEditing(false);
                    }}
                    onCancel={() => setIsEditing(false)}
                />
            )}
        </Card>
    );
};
