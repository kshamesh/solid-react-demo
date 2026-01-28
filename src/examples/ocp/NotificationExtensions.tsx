import React from 'react';
import { Info, XCircle, CheckCircle, Zap } from 'lucide-react';
import { Notification } from './Notification';

// Extension 1: Info Type
export const InfoNotification: React.FC<{ message: string }> = ({ message }) => (
    <Notification icon={<Info size={20} />} className="notification--info">
        {message}
    </Notification>
);

// Extension 2: Error Type
export const ErrorNotification: React.FC<{ message: string }> = ({ message }) => (
    <Notification icon={<XCircle size={20} />} className="notification--error">
        {message}
    </Notification>
);

// Extension 3: Success Type
export const SuccessNotification: React.FC<{ message: string }> = ({ message }) => (
    <Notification icon={<CheckCircle size={20} />} className="notification--success">
        {message}
    </Notification>
);

// Extension 4: A BRAND NEW TYPE without touching the base component!
export const PremiumNotification: React.FC<{ message: string }> = ({ message }) => (
    <Notification
        icon={<Zap size={20} color="#FFD700" fill="#FFD700" />}
        className="notification--premium"
    >
        <span style={{ color: '#FFD700', fontWeight: 'bold' }}>PREMIUM: </span>
        {message}
    </Notification>
);
