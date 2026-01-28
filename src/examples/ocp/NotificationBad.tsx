import React from 'react';
import { Info, AlertTriangle, XCircle, CheckCircle } from 'lucide-react';
import './Notification.css';

// BAD: To add a new type (e.g. 'success'), we have to MODIFY this file.
// This violates Open/Closed Principle.
interface NotificationProps {
    type: 'info' | 'warning' | 'error' | 'success';
    message: string;
}

export const NotificationBad: React.FC<NotificationProps> = ({ type, message }) => {
    let icon;
    let className = 'notification';

    // Logic is coupled directly to the component
    switch (type) {
        case 'info':
            icon = <Info size={20} />;
            className += ' notification--info';
            break;
        case 'warning':
            icon = <AlertTriangle size={20} />;
            className += ' notification--warning';
            break;
        case 'error':
            icon = <XCircle size={20} />;
            className += ' notification--error';
            break;
        case 'success':
            icon = <CheckCircle size={20} />;
            className += ' notification--success';
            break;
    }

    return (
        <div className={className}>
            <div className="notification__icon">{icon}</div>
            <div className="notification__message">{message}</div>
        </div>
    );
};
