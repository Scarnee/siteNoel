export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative border-t border-white/10 py-10">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center">
                <span className="font-display text-lg font-bold text-amber-400">🎄 Les Illuminés de la Moutillière</span>
                <nav className="flex flex-wrap justify-center gap-6 text-sm text-white/60">
                    <a href="#a-propos" className="hover:text-amber-300">
                        À propos
                    </a>
                    <a href="#gallery" className="hover:text-amber-300">
                        Galerie
                    </a>
                    <a href="#localisation" className="hover:text-amber-300">
                        Localisation
                    </a>
                    <a href="#contact" className="hover:text-amber-300">
                        Contact
                    </a>
                </nav>
                <p className="text-xs text-white/40">© {year} Les Illuminés de la Moutillière — Fait avec ❤️ en famille.</p>
            </div>
        </footer>
    );
}
