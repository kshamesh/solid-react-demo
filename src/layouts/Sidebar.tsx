import React from 'react';
import { NavLink } from 'react-router-dom';
import { Layers, Box, Maximize2, GitMerge, Share2, LayoutGrid } from 'lucide-react';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar__logo">
                <LayoutGrid size={24} className="logo-icon" />
                <span className="logo-text">SOLID React</span>
            </div>

            <nav className="sidebar__nav">
                <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Layers size={20} />
                    <span>Intro</span>
                </NavLink>

                <div className="nav-group">
                    <span className="nav-group-title">Principles</span>

                    <NavLink to="/srp" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Box size={20} />
                        <span>Single Responsibility</span>
                    </NavLink>

                    <NavLink to="/ocp" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Maximize2 size={20} />
                        <span>Open / Closed</span>
                    </NavLink>

                    <NavLink to="/lsp" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <GitMerge size={20} />
                        <span>Liskov Substitution</span>
                    </NavLink>

                    <NavLink to="/isp" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <LayoutGrid size={20} />
                        <span>Interface Segregation</span>
                    </NavLink>

                    <NavLink to="/dip" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Share2 size={20} />
                        <span>Dependency Inversion</span>
                    </NavLink>
                </div>
            </nav>
        </aside>
    );
};
