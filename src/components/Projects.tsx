import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { resumeData } from '../data/resume';
import { Play, ArrowUpRight } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';

export const Projects: React.FC = () => {
    const [filter, setFilter] = useState<'all' | 'published'>('all');

    const allProjects = [...resumeData.projects, ...resumeData.personalProjects];
    const displayedProjects = filter === 'all'
        ? allProjects
        : allProjects.filter(p => p.name.includes('(Play Store)'));

    return (
        <section className="py-24 bg-white" id="projects">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
                    <div>
                        <span className="section-label">PORTFOLIO</span>
                        <h2 className="section-title">Featured Work</h2>
                        <p className="max-w-xl text-game-muted text-lg">
                            A selection of mobile applications shipped to production.
                        </p>
                    </div>

                    <div className="flex bg-slate-100 p-1 rounded-full w-fit">
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'all' ? 'bg-white text-game-text shadow-sm' : 'text-game-muted hover:text-game-text'}`}
                        >
                            View All
                        </button>
                        <button
                            onClick={() => setFilter('published')}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'published' ? 'bg-white text-game-text shadow-sm' : 'text-game-muted hover:text-game-text'}`}
                        >
                            Play Store Only
                        </button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {displayedProjects.map((project) => {
                            const projectSlug = project.name.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
                            const hasDetails = !!getProjectBySlug(projectSlug);

                            return (
                                <motion.div
                                    layout
                                    key={project.name}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.3 }}
                                    className="bento-card group flex flex-col h-full relative"
                                >
                                    {hasDetails ? (
                                        <Link to={`/projects/${projectSlug}`} className="absolute inset-0 z-10" aria-label={`View details for ${project.name}`} />
                                    ) : (
                                        <Link to={`/projects/${projectSlug}`} className="absolute inset-0 z-10" aria-label={`View details for ${project.name}`} />
                                    )}

                                    <div className="flex justify-between items-start mb-4">
                                        <div className="h-10 w-10 bounded-full bg-slate-50 flex items-center justify-center text-game-text group-hover:bg-black group-hover:text-white transition-colors duration-300 rounded-full">
                                            <ArrowUpRight size={20} />
                                        </div>
                                        {project.name.includes('(Play Store)') && (
                                            <span className="inline-flex items-center gap-1 bg-green-50 text-green-600 text-xs font-bold px-2 py-1 rounded-full border border-green-100">
                                                <Play size={10} fill="currentColor" />
                                                Live
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="text-xl font-bold text-game-text mb-2 group-hover:text-game-primary transition-colors">
                                        {project.name.replace(' (Play Store)', '')}
                                    </h3>

                                    <p className="text-game-muted text-sm mb-6 flex-grow leading-relaxed">
                                        {project.description}
                                    </p>

                                    <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 mt-auto">
                                        {project.tech.map(t => (
                                            <span key={t} className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            )
                        })}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};
