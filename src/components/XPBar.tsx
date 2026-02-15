import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const XPBar: React.FC = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="fixed top-0 left-0 right-0 h-2 bg-game-card z-50">
            <motion.div
                className="h-full bg-gradient-to-r from-game-primary to-game-secondary origin-left"
                style={{ scaleX }}
            />
            <div className="absolute top-3 left-4 text-xs font-mono text-game-primary font-bold">
                XP PROGRESS
            </div>
        </div>
    );
};
