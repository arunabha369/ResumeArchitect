import React from 'react';
import Navbar from '../components/ui/Navbar';

const MainLayout = ({ children, onDownload }) => {
    return (
        <div className="main-layout">
            <Navbar onDownload={onDownload} />
            <main className="main-content">
                {children}
            </main>
        </div>
    );
};

export default MainLayout;
