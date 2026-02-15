import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { type Screenshot } from '../data/projects';

interface ProjectScreenshotsProps {
    screenshots: Screenshot[];
}

export const ProjectScreenshots: React.FC<ProjectScreenshotsProps> = ({ screenshots }) => {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const openLightbox = (index: number) => setLightboxIndex(index);
    const closeLightbox = () => setLightboxIndex(null);

    const nextImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((prev) => (prev === null || prev === screenshots.length - 1 ? 0 : prev + 1));
        }
    };

    const prevImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((prev) => (prev === null || prev === 0 ? screenshots.length - 1 : prev - 1));
        }
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (lightboxIndex === null) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxIndex]);

    if (!screenshots || screenshots.length === 0) return null;

    return (
        <div className="py-12">
            <h2 className="text-2xl font-bold text-game-text mb-6 flex items-center gap-2">
                App Screenshots
            </h2>

            {/* Desktop Grid / Mobile Scroll */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {screenshots.map((shot, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative cursor-pointer rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-slate-50"
                        onClick={() => openLightbox(index)}
                    >
                        {/* Aspect Ratio Container (approx phone ratio) */}
                        <div className="aspect-[9/19.5] relative">
                            <img
                                src={shot.src}
                                alt={shot.title}
                                loading="lazy"
                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                                    <ZoomIn className="text-game-text" size={24} />
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-white absolute bottom-0 left-0 right-0 border-t border-slate-100">
                            <h3 className="font-bold text-game-text text-sm truncate">{shot.title}</h3>
                            <p className="text-xs text-game-muted truncate">{shot.caption}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {lightboxIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
                        onClick={closeLightbox}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors p-2 z-60"
                        >
                            <X size={32} />
                        </button>

                        {/* Navigation Buttons */}
                        <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-2 hidden md:block"
                        >
                            <ChevronLeft size={40} />
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-2 hidden md:block"
                        >
                            <ChevronRight size={40} />
                        </button>

                        {/* Content */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="max-w-5xl max-h-[90vh] relative flex flex-col items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={screenshots[lightboxIndex].src}
                                alt={screenshots[lightboxIndex].title}
                                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                            />
                            <div className="mt-4 text-center text-white">
                                <h3 className="text-xl font-bold">{screenshots[lightboxIndex].title}</h3>
                                <p className="text-white/70 mt-1">{screenshots[lightboxIndex].caption}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
