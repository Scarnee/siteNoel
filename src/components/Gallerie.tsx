"use client";
import bulkImagesGallerie from "@/utils/bulkImagesGallerie";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Masonry } from "react-plock";

export default function Gallerie() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const close = useCallback(() => setActiveIndex(null), []);
    const showPrev = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        setActiveIndex((i) => (i === null ? null : (i - 1 + bulkImagesGallerie.length) % bulkImagesGallerie.length));
    }, []);
    const showNext = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        setActiveIndex((i) => (i === null ? null : (i + 1) % bulkImagesGallerie.length));
    }, []);

    useEffect(() => {
        if (activeIndex === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft") showPrev();
            if (e.key === "ArrowRight") showNext();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [activeIndex, close, showPrev, showNext]);

    return (
        <section id="gallery" className="relative scroll-mt-24 py-24">
            <div className="mx-auto mb-14 max-w-3xl px-6 text-center">
                <span className="eyebrow">Notre galerie</span>
                <h2 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">Un spectacle à couper le souffle</h2>
                <p className="mt-4 text-lg text-white/70">Chaque lumière raconte une histoire. Cliquez sur une photo pour l&rsquo;admirer en grand.</p>
            </div>

            <Masonry
                className="w-[90%] max-w-7xl self-center mx-auto"
                items={bulkImagesGallerie}
                config={{
                    columns: [1, 2, 4],
                    gap: [24, 16, 12],
                    media: [640, 768, 1024],
                }}
                render={(item, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className="group relative block w-full overflow-hidden rounded-xl ring-1 ring-white/10 transition hover:ring-amber-400/40">
                        <Image
                            src={item}
                            alt={`Illumination de Noël ${idx + 1}`}
                            width={500}
                            height={500}
                            className="w-full transition duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                            <span className="text-2xl">🔍</span>
                        </div>
                    </button>
                )}
            />

            <AnimatePresence>
                {activeIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={close}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
                        <button
                            aria-label="Fermer"
                            onClick={close}
                            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
                            </svg>
                        </button>

                        <button
                            aria-label="Image précédente"
                            onClick={showPrev}
                            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>

                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-h-[85vh] max-w-5xl">
                            <Image
                                src={bulkImagesGallerie[activeIndex]}
                                alt={`Illumination de Noël ${activeIndex + 1}`}
                                width={1400}
                                height={1400}
                                className="max-h-[85vh] w-auto rounded-xl object-contain shadow-2xl"
                            />
                        </motion.div>

                        <button
                            aria-label="Image suivante"
                            onClick={showNext}
                            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
