"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const STATS = [
    { icon: "🔌", value: "10 km", label: "de câbles installés" },
    { icon: "💡", value: "Milliers", label: "de LEDs scintillantes" },
    { icon: "⏱️", value: "Centaines", label: "d'heures de travail" },
    { icon: "❤️", value: "100%", label: "de passion familiale" },
];

export default function APropos() {
    return (
        <section id="a-propos" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
            <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-red-600/20 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />

            <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="relative">
                    <Image
                        src="/megaTree.jpeg"
                        alt="Mega Tree des Illuminés de la Moutillière"
                        width={1000}
                        height={1000}
                        className="rounded-3xl shadow-2xl shadow-black/50 ring-1 ring-white/10"
                    />
                    <div className="glass absolute -bottom-6 -right-6 hidden rounded-2xl px-5 py-4 text-center sm:block">
                        <p className="font-display text-2xl font-bold text-amber-400">2018</p>
                        <p className="text-xs uppercase tracking-wide text-white/70">Année de création</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col items-start gap-5 text-left">
                    <span className="eyebrow">Notre histoire</span>
                    <h2 className="font-display text-3xl font-bold text-white md:text-4xl">Une famille folle de Noël, la magie au rendez-vous</h2>
                    <p className="text-lg text-white/75">
                        Depuis 2018, notre maison et son jardin se transforment en un véritable royaume de Noël, où chaque détail est pensé pour partager la magie et la joie de
                        cette fête.
                    </p>
                    <p className="text-lg text-white/75">Venez découvrir notre univers enchanté et laissez-vous emporter par l&rsquo;esprit de Noël ! ✨</p>

                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
                        className="mt-4 grid w-full grid-cols-2 gap-4">
                        {STATS.map((stat) => (
                            <motion.div
                                key={stat.label}
                                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                                className="glass flex flex-col items-start gap-1 rounded-xl p-4 transition hover:-translate-y-1 hover:border-amber-400/30">
                                <span className="text-2xl">{stat.icon}</span>
                                <span className="font-display text-xl font-bold text-amber-400">{stat.value}</span>
                                <span className="text-sm text-white/70">{stat.label}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
