import React from 'react';
import { clsx } from 'clsx';
import './Notification.css';

export interface NotificationProps {
    icon: React.ReactNode;
    children: React.ReactNode;
    className?: string; // Allow extension of styles
}

// GOOD: This component doesn't know about specific types.
// It relies on abstractions (props) to determine its appearance.
export const Notification: React.FC<NotificationProps> = ({
    icon,
    children,
    className
}) => {
    return (
        <div className={clsx('notification', className)}>
            <div className="notification__icon">{icon}</div>
            <div className="notification__message">{children}</div>
        </div>
    );
};
