export const badExampleCode = `// UserProfileBad.tsx
import React, { useState, useEffect } from 'react';
// ... imports

export const UserProfileBad: React.FC = () => {
  // 1. Data Fetching State
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // 2. Form State
  const [formData, setFormData] = useState({...});
  const [errors, setErrors] = useState<any>({});

  // 3. Data Fetching Effect
  useEffect(() => { /* fetch logic */ }, []);

  // 4. Validation Logic
  const validate = () => { /* ... */ };

  // 5. Submit Logic
  const handleSubmit = (e) => { /* ... */ };

  return (
    // 6. Complex Render Logic with conditionals
    <Card>
      {/* ... monolithic JSX ... */}
    </Card>
  );
};`;

export const goodExampleCode = `// 1. useUser.ts (Data Logic)
export const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  // ... fetching logic
  return { user, loading, updateUser };
};

// 2. UserProfileDisplay.tsx (Pure UI)
export const UserProfileDisplay = ({ user, onEdit }) => (
  <div>
    {/* ... just display ... */}
    <Button onClick={onEdit}>Edit</Button>
  </div>
);

// 3. UserForm.tsx (Form Logic)
export const UserForm = ({ initialData, onSubmit }) => {
  // ... local form state & validation
  return <form>...</form>;
};

// 4. UserProfileGood.tsx (Composition)
export const UserProfileGood = () => {
  const { user, loading, updateUser } = useUser();
  // ...
  return (
    <Card>
      {isEditing 
        ? <UserForm onSubmit={updateUser} ... />
        : <UserProfileDisplay user={user} ... />
      }
    </Card>
  );
};`;
