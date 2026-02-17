import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { DomainStrip } from './DomainStrip';
import { ArrowRight, Download, Code, Smartphone, Zap } from 'lucide-react';

export const Hero: React.FC = () => {
    return (
        <>
            <section className="container mx-auto px-6 py-12 md:py-20 lg:py-24" id="about">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-sm font-medium text-game-primary mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-game-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-game-primary"></span>
                            </span>
                            Available for new projects
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-game-text mb-6 leading-tight">
                            Building <span className="text-game-primary">scalable</span> mobile experiences.
                        </h1>

                        <p className="text-xl text-game-muted mb-8 leading-relaxed max-w-lg">
                            I'm {resumeData.name}, a Flutter Developer crafting high-performance iOS and Android apps with Clean Architecture and intuitive UI.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a href="#projects" className="btn-primary flex items-center gap-2 group">
                                View My Work
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="/resume/Jayanth_P_Resume.pdf"
                                download="Jayanth_P_Resume.pdf"
                                className="btn-secondary flex items-center gap-2 group"
                            >
                                <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
                                Resume
                            </a>
                        </div>
                    </motion.div>

                    {/* Visual / Bento Preview */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Abstract floating elements */}
                        <div className="relative w-full aspect-square max-w-lg mx-auto">
                            {/* Main Card */}
                            <motion.div
                                className="absolute inset-4 bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 z-20 flex flex-col justify-between overflow-hidden"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="h-10 w-10 bg-game-primary/10 rounded-full flex items-center justify-center text-game-primary">
                                        <Code size={20} />
                                    </div>
                                    <div className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full">
                                        Flutter Expert
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                                    <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                                    <div className="h-24 bg-slate-50 rounded-lg border border-slate-100 w-full mt-4 flex items-center justify-center">
                                        <span className="text-slate-300 font-mono text-xs">code_preview.dart</span>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating Card 1 */}
                            <motion.div
                                className="absolute -top-4 -right-4 w-40 h-40 bg-white rounded-2xl shadow-lg border border-slate-100 p-4 z-30 flex flex-col items-center justify-center gap-2"
                                animate={{ y: [0, 15, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            >
                                <div className="h-12 w-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                                    <Smartphone size={24} />
                                </div>
                                <div className="text-center">
                                    <div className="font-bold text-lg text-game-text">20+</div>
                                    <div className="text-xs text-game-muted">Apps Shipped</div>
                                </div>
                            </motion.div>

                            {/* Floating Card 2 */}
                            <motion.div
                                className="absolute -bottom-8 -left-4 w-48 bg-white rounded-2xl shadow-lg border border-slate-100 p-4 z-30 flex items-center gap-4"
                                animate={{ y: [0, -12, 0] }}
                                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            >
                                <div className="h-10 w-10 bg-orange-50 rounded-full flex items-center justify-center text-orange-500">
                                    <Zap size={20} />
                                </div>
                                <div>
                                    <div className="font-bold text-sm text-game-text">High Performance</div>
                                    <div className="text-xs text-game-muted">60 FPS Guaranteed</div>
                                </div>
                            </motion.div>

                            {/* Background Blob */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-game-primary/20 to-game-secondary/20 rounded-full blur-3xl -z-10 transform scale-110" />
                        </div>
                    </motion.div>
                </div>
            </section>

            <DomainStrip />
        </>
    );
};
