import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700", "800", "900"], variable: "--font-display" });

export const metadata: Metadata = {
    title: "Les Illuminés de la Moutillière | Illuminations de Noël",
    description: "Depuis 2018, notre maison et son jardin se transforment en un royaume de Noël féérique : des milliers de lumières, 5 km de câbles et une passion familiale sans limites.",
    openGraph: {
        title: "Les Illuminés de la Moutillière",
        description: "Plongez dans la magie de Noël avec nos créations lumineuses uniques.",
        images: ["/baniere2.jpeg"],
        locale: "fr_FR",
        type: "website",
    },
};

export const viewport: Viewport = {
    themeColor: "#05070f",
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
            <body className="w-full bg-[#05070f] font-sans text-white antialiased">
                <Providers>
                    <Header />
                    {children}
                    <Footer />
                    <Analytics />
                </Providers>
            </body>
        </html>
    );
}
