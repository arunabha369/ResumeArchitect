import React from 'react';
import { FileText, Download, Github } from 'lucide-react';

const Navbar = ({ onDownload }) => {
    return (
        <nav className="navbar">
            <div className="nav-brand">
                <FileText className="nav-icon" size={24} />
                <span className="nav-title">ResumeArchitect</span>
            </div>
            <div className="nav-actions">
                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link"
                >
                    <Github size={20} />
                    <span>Star on GitHub</span>
                </a>
                <button className="btn-primary" onClick={onDownload}>
                    <Download size={18} />
                    <span>Export PDF</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
