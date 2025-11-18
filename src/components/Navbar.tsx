// src/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CartButton from "@/components/CartButton";
import { Globe, Search, User2, ChevronDown } from "lucide-react";
import SearchInline from "@/components/SearchInline"; // <= AJOUT

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false); // <= AJOUT

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-white/90 backdrop-blur ${scrolled ? "shadow-sm" : ""}`}>
      <nav className="max-w-7xl mx-auto w-full px-4">
        <div className="flex items-center justify-between h-16">
          {/* Gauche */}
          <div className="hidden md:flex min-w-[320px] items-center gap-6 text-sm">
            <div className="group relative">
              <button className="flex items-center gap-1">Shop <ChevronDown size={16}/></button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition
                              absolute left-0 mt-2 bg-white shadow rounded-xl p-3 min-w-56">
                <div className="grid gap-2">
                  <Link href="/collections/all" className="hover:underline">All collections</Link>
                  <Link href="/collections/bra" className="hover:underline">Bra</Link>
                  <Link href="/collections/leggings" className="hover:underline">Leggings</Link>
                </div>
              </div>
            </div>
            <div className="group relative">
              <button className="flex items-center gap-1">The brand <ChevronDown size={16}/></button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition
                              absolute left-0 mt-2 bg-white shadow rounded-xl p-3 min-w-56">
                <div className="grid gap-2">
                  <Link href="/pages/our-story" className="hover:underline">Our story</Link>
                  <Link href="/pages/faq" className="hover:underline">FAQ</Link>
<Link href="/account/login" aria-label="Account">
  <User2 />
</Link>
                </div>
              </div>
            </div>
            <Link href="/blog" className="hover:underline">Blog</Link>
          </div>

          {/* Logo centré */}
          <Link href="/" className="text-xl tracking-widest font-bold md:absolute md:left-1/2 md:-translate-x-1/2">
            MAKA
          </Link>

          {/* Droite */}
          <div className="flex min-w-[320px] items-center justify-end gap-4">
            <button aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search />
            </button>
            <Link href="/account" aria-label="Account"><User2 /></Link>
            <CartButton />
            <button aria-label="Country / Language"><Globe /></button>
          </div>
        </div>
      </nav>

      {/* --- Bandeau + résultats sous la navbar --- */}
      <SearchInline open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
