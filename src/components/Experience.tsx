import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';

export const Experience: React.FC = () => {
    return (
        <section className="py-24 bg-white" id="experience">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="section-label">EXPERIENCE</span>
                    <h2 className="section-title">Professional Journey</h2>
                    <p className="section-desc">
                        Over 3 years of experience shipping high-quality mobile products.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-12 relative">
                    {/* Timeline Line */}
                    <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-slate-200 hidden md:block" />

                    {resumeData.experience.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative md:pl-20"
                        >
                            {/* Timeline Dot (Desktop) */}
                            <div className="absolute left-0 top-0 w-14 h-14 bg-white border border-slate-200 rounded-full hidden md:flex items-center justify-center text-lg font-bold text-game-muted shadow-sm z-10">
                                {String(index + 1).padStart(2, '0')}
                            </div>

                            <div className="bento-card group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b border-slate-100 pb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-game-text group-hover:text-game-primary transition-colors">
                                            {exp.role}
                                        </h3>
                                        <div className="text-game-muted font-medium mt-1">
                                            {exp.company}
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:items-end mt-2 md:mt-0 gap-1">
                                        <span className="text-sm font-semibold text-game-text bg-slate-100 px-3 py-1 rounded-full w-fit">
                                            {exp.period}
                                        </span>
                                        <span className="text-xs text-game-muted block">
                                            {exp.location}
                                        </span>
                                    </div>
                                </div>

                                <ul className="space-y-3">
                                    {exp.highlights.map((item, i) => (
                                        <li key={i} className="flex gap-3 text-game-muted text-sm leading-relaxed">
                                            <span className="text-game-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-game-primary flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
