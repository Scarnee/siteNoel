"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const LINKS = [
    { href: "#a-propos", label: "À propos" },
    { href: "#gallery", label: "Galerie" },
    { href: "#localisation", label: "Localisation" },
    { href: "#contact", label: "Contact" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeHash, setActiveHash] = useState("");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
        if (!sections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveHash(`#${entry.target.id}`);
                    }
                });
            },
            { rootMargin: "-45% 0px -45% 0px" }
        );

        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header
            className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
                scrolled ? "bg-[#05070f]/85 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40" : "bg-transparent"
            }`}>
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
                <a href="#accueil" className="flex items-center gap-2 font-display text-xl font-bold text-amber-400 sm:text-2xl">
                    <span>🎄</span>
                    <span>Les Illuminés</span>
                </a>

                <nav className="hidden items-center gap-8 md:flex">
                    {LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`group relative text-sm font-semibold uppercase tracking-wide transition-colors ${
                                activeHash === link.href ? "text-amber-400" : "text-white/80 hover:text-amber-300"
                            }`}>
                            {link.label}
                            <span
                                className={`absolute -bottom-1 left-0 h-[2px] bg-amber-400 transition-all duration-300 ${
                                    activeHash === link.href ? "w-full" : "w-0 group-hover:w-full"
                                }`}
                            />
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-500 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition hover:scale-105 hover:shadow-red-600/50">
                        Nous écrire
                    </a>
                </nav>

                <button
                    aria-label="Ouvrir le menu"
                    onClick={() => setMenuOpen((v) => !v)}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden">
                    {menuOpen ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
                        </svg>
                    ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
                        </svg>
                    )}
                </button>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <motion.nav
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-white/10 bg-[#05070f]/95 backdrop-blur-md md:hidden">
                        <div className="flex flex-col gap-4 px-6 py-6">
                            {LINKS.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={closeMenu}
                                    className={`text-lg font-semibold ${activeHash === link.href ? "text-amber-400" : "text-white/85"}`}>
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                onClick={closeMenu}
                                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-500 px-5 py-3 text-sm font-bold text-white shadow-lg">
                                Nous écrire
                            </a>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
