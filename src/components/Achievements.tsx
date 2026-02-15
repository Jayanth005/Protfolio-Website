import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { value: '20+', label: 'Applications Shipped' },
    { value: '8+', label: 'Diverse Domains' },
    { value: '3+', label: 'Years Experience' },
    { value: '100%', label: 'Client Satisfaction' },
];

export const Achievements: React.FC = () => {
    return (
        <section className="py-20 border-y border-slate-100 bg-slate-50/50">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-4xl md:text-5xl font-bold text-game-text mb-2 tracking-tight">
                                {stat.value}
                            </div>
                            <div className="text-sm font-semibold text-game-muted uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
