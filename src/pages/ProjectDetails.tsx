import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { getProjectBySlug, type ProjectSection } from '../data/projects';
import { MainLayout } from '../layouts/MainLayout';
import { ProjectScreenshots } from '../components/ProjectScreenshots';

export const ProjectDetails: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const project = getProjectBySlug(slug || '');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!project) {
        return (
            <MainLayout>
                <div className="container mx-auto px-6 py-24 text-center">
                    <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                    <p className="text-game-muted mb-8">The project you are looking for does not exist.</p>
                    <Link to="/" className="inline-block bg-game-primary text-white px-6 py-2 rounded-full font-medium hover:bg-game-primary/90 transition-colors">Go Home</Link>
                </div>
            </MainLayout>
        );
    }

    const renderSection = (section: ProjectSection, index: number) => {
        return (
            <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bento-card mb-8"
            >
                <h3 className="text-2xl font-bold mb-4 text-game-text flex items-center gap-2">
                    {section.title}
                </h3>

                {section.type === 'text' && (
                    <p className="text-game-muted leading-relaxed text-lg whitespace-pre-line">
                        {section.content}
                    </p>
                )}

                {section.type === 'list' && (
                    <ul className="space-y-3">
                        {section.items?.map((item, i) => (
                            <li key={i} className="flex gap-3 text-game-muted text-lg leading-relaxed">
                                <span className="text-game-primary mt-2 h-1.5 w-1.5 rounded-full bg-game-primary flex-shrink-0" />
                                <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-game-text font-semibold">$1</strong>') }} />
                            </li>
                        ))}
                    </ul>
                )}

                {section.type === 'features' && (
                    <div className="grid md:grid-cols-2 gap-4">
                        {section.items?.map((item, i) => (
                            <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <span className="text-sm text-game-muted block leading-relaxed" dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-game-text font-semibold block mb-1 text-base">$1</strong>') }} />
                            </div>
                        ))}
                    </div>
                )}
            </motion.div>
        );
    };

    return (
        <MainLayout>
            <div className="container mx-auto px-6 py-12 md:py-20">
                {/* Back Button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8"
                >
                    <Link to="/#projects" className="inline-flex items-center gap-2 text-game-muted hover:text-game-primary transition-colors font-medium">
                        <ArrowLeft size={20} />
                        Back to Projects
                    </Link>
                </motion.div>

                {/* Header */}
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-12"
                    >
                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.slice(0, 3).map(tag => (
                                <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold border border-blue-100">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-game-text mb-6">
                            {project.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-game-muted font-light leading-relaxed mb-6">
                            {project.subtitle}
                        </p>

                        {slug === 'just-my-finance' && (
                            <Link
                                to="/projects/just-my-finance/privacy-policy"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-game-primary/20 text-game-primary font-semibold hover:bg-game-primary hover:text-white transition-all duration-300"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /></svg>
                                Privacy Policy
                            </Link>
                        )}
                    </motion.div>

                    {/* Screenshots */}
                    {project.screenshots && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-12"
                        >
                            <ProjectScreenshots screenshots={project.screenshots} />
                        </motion.div>
                    )}

                    {/* Content Sections */}
                    <div className="space-y-4">
                        {project.sections.map((section, index) => renderSection(section, index))}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};
