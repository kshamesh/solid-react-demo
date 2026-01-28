import React from 'react';
import { Button } from '../../components/ui/Button';

// BAD: This component extends Button but breaks its contract.
// Liskov Substitution Principle says: Subtypes must be substitutable for their base types.
// A user of <Button> expects 'onClick' to work and 'disabled' to work.
// This RedButton overrides explicitly and silently ignores onClick in some cases,
// or throws errors for standard props.

interface RedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isUrgent?: boolean;
}

export const RedButtonBad: React.FC<RedButtonProps> = ({ isUrgent, onClick, ...props }) => {
    // VIOLATION: derived component changes behavior of base prop drastically
    // or precondition strengthening (throwing error where base doesn't).
    if (props.disabled) {
        throw new Error('RedButton cannot be disabled!'); // Violation! Base Button can be disabled.
    }

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        // VIOLATION: ignoring the event or changing expected behavior unpredictably
        if (isUrgent) {
            alert("URGENT ACTION! (OnClick ignored)");
            return;
        }
        onClick?.(e);
    };

    return (
        <Button
            {...props}
            variant="danger"
            onClick={handleClick}
            style={{ transform: isUrgent ? 'scale(1.1)' : 'none' }}
        >
            {isUrgent ? "URGENT: " : ""}{props.children}
        </Button>
    );
};
