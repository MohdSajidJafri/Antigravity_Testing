import React from 'react';
import { motion } from 'framer-motion';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-y-auto overflow-x-hidden custom-scrollbar">
            {/* Background Orbs */}
            <motion.div
                className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/40 rounded-full mix-blend-screen filter blur-[100px]"
                animate={{ x: [0, 100, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/40 rounded-full mix-blend-screen filter blur-[100px]"
                animate={{ x: [0, -100, 0], y: [0, -50, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="absolute top-[40%] left-[40%] w-72 h-72 bg-pink-600/30 rounded-full mix-blend-screen filter blur-[100px]"
                animate={{ x: [0, 50, 0], y: [0, 50, 0], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />

            {/* Main Content */}
            <div className="z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[85vh]">
                {children}
            </div>
        </div>
    );
};

export default Layout;
