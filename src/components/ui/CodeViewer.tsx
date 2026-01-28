import React from 'react';
import { clsx } from 'clsx';
import './CodeViewer.css';

interface CodeViewerProps {
    code: string;
    language?: string;
    title?: string;
    className?: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({
    code,
    language = 'typescript',
    title,
    className
}) => {
    return (
        <div className={clsx('code-viewer', className)}>
            {title && <div className="code-viewer__header">{title}</div>}
            <pre className="code-viewer__content">
                <code className={`language-${language}`}>{code.trim()}</code>
            </pre>
        </div>
    );
};
