import React from 'react';
import { clsx } from 'clsx';
import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    icon,
    children,
    disabled,
    ...props
}) => {
    return (
        <button
            className={clsx(
                'btn',
                `btn--${variant}`,
                `btn--${size}`,
                isLoading && 'btn--loading',
                className
            )}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? <span className="spinner" /> : icon && <span className="btn__icon">{icon}</span>}
            {children}
        </button>
    );
};
