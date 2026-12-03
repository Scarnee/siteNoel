"use client";

import { sendEmails } from "@/utils/send-emails";
import { useState } from "react";
import { useForm } from "react-hook-form";

export type ContactFormData = {
    name: string;
    email: string;
    message: string;
};

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>();
    const [status, setStatus] = useState<Status>("idle");
    const [feedback, setFeedback] = useState("");

    async function onSubmit(data: ContactFormData) {
        setStatus("sending");
        try {
            const message = await sendEmails(data);
            setFeedback(message || "Message envoyé !");
            setStatus("success");
            reset();
        } catch (err) {
            setFeedback(err instanceof Error ? err.message : "Une erreur est survenue, veuillez réessayer.");
            setStatus("error");
        }
    }

    return (
        <section id="contact" className="relative scroll-mt-24 py-24">
            <div className="mx-auto max-w-2xl px-6 text-center">
                <span className="eyebrow">Restons en contact</span>
                <h2 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">Une question, un message ? 🎅</h2>
                <p className="mt-4 text-lg text-white/70">On vous répond avec plaisir et le plus vite possible !</p>

                <form onSubmit={handleSubmit(onSubmit)} className="glass mt-10 flex flex-col gap-5 rounded-2xl p-8 text-left shadow-2xl shadow-black/40">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-white/60">
                            Nom
                        </label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Votre nom"
                            {...register("name", { required: true })}
                            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                        />
                        {errors.name && <span className="text-sm text-red-400">Merci de renseigner votre nom.</span>}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide text-white/60">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Votre email"
                            {...register("email", { required: true })}
                            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                        />
                        {errors.email && <span className="text-sm text-red-400">Merci de renseigner un email valide.</span>}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-white/60">
                            Message
                        </label>
                        <textarea
                            id="message"
                            placeholder="Votre message"
                            rows={4}
                            {...register("message", { required: true })}
                            className="resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                        />
                        {errors.message && <span className="text-sm text-red-400">Merci de renseigner un message.</span>}
                    </div>

                    <button
                        type="submit"
                        disabled={status === "sending"}
                        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-500 px-6 py-3 text-base font-bold text-white shadow-lg shadow-red-600/30 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60">
                        {status === "sending" ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                Envoi en cours...
                            </>
                        ) : (
                            <>🎁 Envoyer</>
                        )}
                    </button>

                    {status === "success" && <p className="rounded-lg bg-emerald-500/15 px-4 py-3 text-sm font-medium text-emerald-300">✅ {feedback}</p>}
                    {status === "error" && <p className="rounded-lg bg-red-500/15 px-4 py-3 text-sm font-medium text-red-300">⚠️ {feedback}</p>}
                </form>
            </div>
        </section>
    );
}
