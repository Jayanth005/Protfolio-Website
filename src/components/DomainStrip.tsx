import React from 'react';
import { motion } from 'framer-motion';

const domains = [
    "Fintech", "Healthcare", "E-commerce", "SaaS", "Real Estate", "EdTech", "Gaming", "Travel", "Dating"
];

export const DomainStrip: React.FC = () => {
    return (
        <div className="w-full overflow-hidden bg-white border-y border-slate-100 py-8">
            <div className="container mx-auto px-6 mb-4 text-center">
                <span className="text-xs font-bold tracking-widest text-game-muted uppercase">Experienced Across Domains</span>
            </div>
            <div className="relative flex overflow-x-hidden group">
                <motion.div
                    className="flex gap-8 px-4 whitespace-nowrap"
                    animate={{ x: [0, -1000] }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 40,
                        ease: "linear",
                    }}
                >
                    {/* Duplicate list for seamless loop */}
                    {[...domains, ...domains, ...domains].map((domain, i) => (
                        <div
                            key={i}
                            className="text-xl md:text-2xl font-bold text-slate-300 hover:text-game-primary transition-colors cursor-default"
                        >
                            {domain}
                        </div>
                    ))}
                </motion.div>

                {/* Fade edges */}
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none" />
            </div>
        </div>
    );
};
