import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { Smartphone, Database, Server, Layers, CreditCard, PenTool } from 'lucide-react';

const icons: Record<string, any> = {
    "Mobile Development": Smartphone,
    "Backend Integration": Server,
    "State Management": Layers,
    "Architecture": Database, // Using Database as placeholder for Architecture structure
    "Payments": CreditCard,
    "Tools & Other": PenTool
};

export const Skills: React.FC = () => {
    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden" id="skills">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <span className="section-label">EXPERTISE</span>
                    <h2 className="section-title">Technical Arsenal</h2>
                    <p className="section-desc">
                        A comprehensive toolkit for building robust, scalable applications.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.entries(resumeData.skills).map(([category, skills], index) => {
                        // Map resume standard keys to readable titles if needed or use direct
                        const titleMap: Record<string, string> = {
                            mobile: "Mobile Development",
                            stateManagement: "State Management",
                            backend: "Backend Integration",
                            architecture: "Architecture",
                            payments: "Payments",
                            tools: "Tools & Other"
                        };
                        const title = titleMap[category] || category;
                        const Icon = icons[title] || PenTool;

                        return (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bento-card group hover:border-game-primary/30"
                            >
                                <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center text-game-primary mb-4 group-hover:bg-game-primary group-hover:text-white transition-colors duration-300">
                                    <Icon size={20} />
                                </div>

                                <h3 className="text-lg font-bold text-game-text mb-3">{title}</h3>

                                <div className="flex flex-wrap gap-2">
                                    {skills.map(skill => (
                                        <span key={skill} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-50 text-game-muted border border-slate-100 group-hover:border-game-primary/20 transition-colors">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
