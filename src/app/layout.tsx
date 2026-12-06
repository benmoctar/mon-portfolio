import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import profile from "@/content/profile.json";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const fullName = `${profile.identity.first_name} ${profile.identity.last_name}`;
const description = `Développeur full-stack Java / Spring Boot / Angular et TypeScript / React Native, en M2 IDL à Aix-Marseille Université. Recherche un stage de fin d'études de ${profile.identity.availability}.`;

export const metadata: Metadata = {
  title: `${fullName} · Développeur Full-Stack`,
  description,
  authors: [{ name: fullName }],
  openGraph: {
    title: `${fullName} · Développeur Full-Stack`,
    description,
    type: "profile",
    locale: "fr_FR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${grotesk.variable} ${jetbrains.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
