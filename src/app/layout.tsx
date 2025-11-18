// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MAKA Activewear",
  description: "Modest activewear – move with confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
   <html lang="fr">
      <body className="antialiased min-h-dvh">
        {/* Barre d'annonce */}
        <div className="w-full bg-[#8F5B5E] text-white text-center py-2 text-sm">
          Livraison gratuite dès 99€
        </div>

        <Navbar />

        <main className="min-h-[60vh]">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
