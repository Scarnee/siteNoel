export default function MyMap() {
    return (
        <section id="localisation" className="relative scroll-mt-24 py-24">
            <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2 md:items-center">
                <div className="flex flex-col items-start gap-5 text-left">
                    <span className="eyebrow">Localisation</span>
                    <h2 className="font-display text-3xl font-bold text-white md:text-4xl">Venez vivre la magie en famille</h2>
                    <p className="text-lg text-white/75">
                        Nos illuminations sont visibles chaque soir à la tombée de la nuit durant toute la période de Noël. Suivez l&rsquo;itinéraire ci-dessous pour venir nous
                        rendre visite !
                    </p>
                    <a
                        href="https://www.google.com/maps/search/?api=1&query=Les+illumin%C3%A9s+de+la+Moutilliere"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-3 text-base font-bold text-white shadow-lg shadow-emerald-600/30 transition hover:scale-105">
                        🧭 Itinéraire
                    </a>
                </div>

                <div className="glass overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2738.989122865927!2d-1.4076989233195742!3d46.646729653766315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x480425ac45d57193%3A0x61d2fb91e5d8d146!2sLes%20illumin%C3%A9s%20de%20la%20Moutilliere!5e0!3m2!1sfr!2sfr!4v1733060603440!5m2!1sfr!2sfr"
                        width="100%"
                        height="420"
                        style={{ border: 0, display: "block" }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </section>
    );
}
