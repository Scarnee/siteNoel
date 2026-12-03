"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Banner() {
    return (
        <section id="accueil" className="relative flex h-screen min-h-[640px] items-center overflow-hidden">
            <div id="banner" className="absolute inset-0 -z-10">
                <Image src="/baniere2.jpeg" alt="Bannière des Illuminés de la Moutillière" fill priority className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#05070f]" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center text-white">
                <motion.span
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold text-amber-300">
                    ✨ Une tradition familiale depuis 2018
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="bg-gradient-to-r from-amber-300 via-red-400 to-emerald-300 bg-clip-text font-display text-5xl font-extrabold leading-tight text-transparent drop-shadow-sm md:text-7xl">
                    Les Illuminés de la Moutillière
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                    className="mt-6 max-w-2xl text-lg text-white/85 md:text-xl">
                    Plongez dans la magie de Noël avec nos créations lumineuses uniques et notre passion sans limites !
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="mt-10 flex flex-wrap items-center justify-center gap-4">
                    <a
                        href="#gallery"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-500 px-7 py-3 text-base font-bold text-white shadow-lg shadow-red-600/40 transition hover:scale-105 hover:shadow-red-600/60">
                        🎁 Voir la galerie
                    </a>
                    <a
                        href="#localisation"
                        className="glass inline-flex items-center gap-2 rounded-full px-7 py-3 text-base font-semibold text-white transition hover:bg-white/10">
                        📍 Nous trouver
                    </a>
                </motion.div>
            </div>

            <motion.a
                href="#a-propos"
                aria-label="Défiler vers le bas"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70">
                <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.div>
            </motion.a>
        </section>
    );
}
