import React from 'react';
import { resumeData } from '../data/resume';
import { Mail, Linkedin, Github } from 'lucide-react';

export const Contact: React.FC = () => {
    return (
        <section className="py-24 bg-slate-50" id="contact">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto bg-game-primary rounded-[2.5rem] p-8 md:p-16 text-center text-white shadow-2xl shadow-game-primary/30 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />

                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
                            Ready to launch your next project?
                        </h2>
                        <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
                            Let's collaborate to build something exceptional. I'm available for freelance projects and full-time opportunities.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href={`mailto:${resumeData.email}`}
                                className="bg-white text-game-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-transform hover:scale-105 shadow-lg flex items-center gap-2"
                            >
                                <Mail size={20} />
                                Send an Email
                            </a>
                            <a
                                href={resumeData.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-game-primary border-2 border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-transform hover:scale-105 flex items-center gap-2"
                            >
                                <Linkedin size={20} />
                                LinkedIn
                            </a>
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/10 flex justify-center gap-8 text-white/60">
                            <a href="https://github.com" className="hover:text-white transition-colors">
                                <Github size={24} />
                            </a>
                            <a href={resumeData.linkedin} className="hover:text-white transition-colors">
                                <Linkedin size={24} />
                            </a>
                            <a href={`mailto:${resumeData.email}`} className="hover:text-white transition-colors">
                                <Mail size={24} />
                            </a>
                        </div>

                        <div className="mt-8 text-sm text-white/40">
                            © {new Date().getFullYear()} {resumeData.name}. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
