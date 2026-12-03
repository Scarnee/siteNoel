import { ContactFormData } from "@/components/Contact";

export async function sendEmails(data: ContactFormData): Promise<string> {
    const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    const json = await res.json();

    if (!res.ok) {
        throw new Error(typeof json.error === "string" ? json.error : "Une erreur est survenue, veuillez réessayer.");
    }

    return json.message as string;
}
