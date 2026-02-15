import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { Code2, GitBranch, Terminal, Globe, Cloud, Database } from 'lucide-react';

// Map tools to icons for visual interest
const getIcon = (tool: string) => {
    if (tool.includes('Git')) return GitBranch;
    if (tool.includes('Postman')) return Globe;
    if (tool.includes('Firebase')) return Cloud;
    if (tool.includes('Data')) return Database;
    if (tool.includes('CI/CD')) return Terminal;
    return Code2;
};

export const Tools: React.FC = () => {
    const tools = [...resumeData.skills.tools, ...resumeData.skills.backend];

    return (
        <section className="py-24 bg-white border-t border-slate-100">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <span className="section-label">INTEGRATIONS</span>
                    <h2 className="section-title">Tools & Technologies</h2>
                    <p className="section-desc">
                        Seamlessly integrated with the modern development stack.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {tools.slice(0, 12).map((tool, index) => {
                        const Icon = getIcon(tool);
                        return (
                            <motion.div
                                key={tool}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-white hover:shadow-soft transition-all duration-300 group"
                            >
                                <Icon className="text-game-muted group-hover:text-game-primary transition-colors" size={24} />
                                <span className="text-xs font-semibold text-game-text text-center">{tool.split(' ')[0]}</span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
