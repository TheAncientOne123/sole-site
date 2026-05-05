import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solé Renta de Vestidos — Torreon, Mexico",
  description:
    "¿No tienes nada que ponerte para ese evento especial? En Solé Renta de Vestidos estamos felices de ayudarte. Catálogo de vestidos para renta en Torreon.",
  openGraph: {
    title: "Solé Renta de Vestidos",
    description: "Catálogo de vestidos para renta en Torreon, Mexico.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-inter antialiased bg-white text-sole-dark">
        {children}
      </body>
    </html>
  );
}
