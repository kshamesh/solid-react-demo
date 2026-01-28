import React from 'react';
import { Button } from '../../components/ui/Button';
import { AlertCircle } from 'lucide-react';

interface UrgentButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    // Good: We extend standard props without changing their meaning
}

export const UrgentButtonGood: React.FC<UrgentButtonProps> = ({ children, className, ...props }) => {
    // GOOD: No surprises.
    // - It accepts all Button props.
    // - It doesn't throw errors for standard attributes like 'disabled'.
    // - It wraps behavior (adding icon) without breaking expectations.

    return (
        <Button
            variant="danger"
            icon={<AlertCircle size={16} />}
            className={`urgent-btn ${className || ''}`}
            {...props}
        >
            {children}
        </Button>
    );
};
