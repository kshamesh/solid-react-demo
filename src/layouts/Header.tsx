import React from 'react';
import { Github, Sun, Moon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useTheme } from '../context/ThemeContext';
import './Header.css';

export const Header: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="header">
            <div className="container header__container">
                <h2 className="header__title">SOLID Principles Demo</h2>
                <div className="header__actions" style={{ display: 'flex', gap: '8px' }}>
                    <Button variant="ghost" size="sm" onClick={toggleTheme} icon={theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}>
                        {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    </Button>
                    <Button variant="ghost" size="sm" icon={<Github size={18} />} onClick={() => window.open('https://github.com/kshamesh/solid-react-demo', '_blank')}>
                        Repository
                    </Button>
                </div>
            </div>
        </header>
    );
};
