"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";

function IconInstagram(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm-5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.25a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5ZM18 6.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: envoie à ta route / API newsletter
    setEmail("");
  };

  return (
    <footer className="relative bg-[#8F5B5E] text-[#F3EDEB] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        {/* grille principale */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-wide uppercase">
              Newsletter
            </h3>
            <p className="mt-3 text-sm/6 text-white/85">
              Inscrivez-vous pour ne rien manquer : offres exclusives et
              nouveautés en avant-première.
            </p>

            <form onSubmit={submit} className="mt-5 flex max-w-md items-stretch gap-2">
              <label htmlFor="newsletter" className="sr-only">
                Email
              </label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-md bg-white/10 border border-white/20 px-3 py-2 text-sm placeholder-white/70 text-white outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="rounded-md bg-white/90 hover:bg-white text-[#8F5B5E] px-4 py-2 text-sm font-medium transition"
              >
                OK
              </button>
            </form>

            <p className="mt-3 text-xs text-white/80">
              En vous abonnant, vous acceptez les{" "}
              <Link href="/terms" className="underline">
                Terms of Use
              </Link>{" "}
              &amp;{" "}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>.
            </p>

            {/* Réseaux sociaux */}
            <div className="mt-6">
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/15 transition"
                aria-label="Instagram"
                title="Instagram"
              >
                <IconInstagram className="h-5 w-5 text-white" />
              </Link>
            </div>

            <p className="mt-8 text-xs/5 text-white/85">
              © {new Date().getFullYear()}, MAKA.{" "}
              <Link
                href="https://trendup.example"
                target="_blank"
                className="underline"
              >
                Design by TrendUp
              </Link>
            </p>
          </div>

          {/* Colonne 1 */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase">
              Notre marque
            </h3>
            <ul className="mt-4 space-y-3 text-sm/6 text-white/90">
              <li>
                <Link href="/pages/our-story" className="hover:underline">
                  Notre histoire
                </Link>
              </li>
              <li>
                <Link href="/pages/info" className="hover:underline">
                  Informations
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:underline">
                  Communauté
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 2 */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase">
              Besoin d&apos;aide ?
            </h3>
            <ul className="mt-4 space-y-3 text-sm/6 text-white/90">
              <li>
                <Link href="/faq" className="hover:underline">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Nous contacter
                </Link>
              </li>
              <li>
                <Link href="/delivery-returns" className="hover:underline">
                  Livraison &amp; Retours
                </Link>
              </li>
              <li>
                <Link href="/cgv" className="hover:underline">
                  CGV
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase">
              Politique
            </h3>
            <ul className="mt-4 space-y-3 text-sm/6 text-white/90">
              <li>
                <Link href="/legal" className="hover:underline">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:underline">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Logo à droite */}
          <div className="hidden md:block">
            <Link href="/" className="inline-flex items-center gap-3">
              {/* Si tu as un logo : remplace src par ton fichier dans /public */}
              {/* <Image src="/logo-maka.svg" alt="MAKA" width={120} height={40} /> */}
              <span className="text-2xl font-semibold tracking-widest">
                MAKA
              </span>
            </Link>
          </div>
        </div>

        {/* Barre du bas : langue / devise */}
        <div className="mt-10 border-t border-white/15 pt-6 flex flex-wrap items-center justify-end gap-4 text-sm text-white/90">
          <div className="flex items-center gap-1">
            <span>Français</span>
            <span className="text-white/60">▼</span>
          </div>
          <div className="flex items-center gap-1">
            <span>Tunisie (EUR €)</span>
            <span className="text-white/60">▼</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
