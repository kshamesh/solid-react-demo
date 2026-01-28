import React from 'react';
import { clsx } from 'clsx';
import './Card.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string;
    description?: string;
    footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
    className,
    title,
    description,
    footer,
    children,
    ...props
}) => {
    return (
        <div className={clsx('card', className)} {...props}>
            {(title || description) && (
                <div className="card__header">
                    {title && <h3 className="card__title">{title}</h3>}
                    {description && <p className="card__description">{description}</p>}
                </div>
            )}
            <div className="card__content">{children}</div>
            {footer && <div className="card__footer">{footer}</div>}
        </div>
    );
};
