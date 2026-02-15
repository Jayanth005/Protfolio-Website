import React from 'react';
import { Navigation } from '../components/Navigation';

interface MainLayoutProps {
    children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <main className="min-h-screen w-full relative">
            <Navigation />
            <div className="pt-24 pb-12">
                {children}
            </div>
        </main>
    );
};
