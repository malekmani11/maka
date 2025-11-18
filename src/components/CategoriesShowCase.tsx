"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Cat = {
  key: string;
  title: string;
  description: string;
  href?: string;
  image: string;
  soon?: boolean;
};

const CATS: Cat[] = [
  {
    key: "without-hijab",
    title: "Modesty girls without hijab",
    description:
      "Des ensembles sobres et techniques pour bouger librement, sans compromis sur le style.",
    href: "/collections/without-hijab",
    // 👉 image sans hijab
    image: "/mock/p10.jpg",
  },
  {
    key: "with-hijab",
    title: "Modesty girls with hijab",
    description:
      "Coupes étudiées, tissus respirants et couvrance adaptée pour t’accompagner dans chaque mouvement.",
    href: "/collections/with-hijab",
    // 👉 image avec hijab
    image: "/mock/p11.jpg",
  },
  {
    key: "casual",
    title: "Casual (coming soon)",
    description:
      "Une ligne casual pour la vie de tous les jours — confort, douceur, silhouettes essentielles. Arrive bientôt.",
    image: "/mock/p7.jpg",
    soon: true,
  },
];

const CLICK_PAUSE_MS = 300; // ⏱️ tempo sur chaque clic

export default function CategoriesShowcase() {
  const [active, setActive] = useState(0);
  const [isFading, setIsFading] = useState(false); // bloque les clics pendant l’anim

  const current = CATS[active];

  const handlePick = (i: number, soon?: boolean) => {
    if (soon || isFading || i === active) return; // on ignore
    setIsFading(true);           // -> fade out
    setTimeout(() => {
      setActive(i);              // switch image pendant opacité 0
      setIsFading(false);        // -> fade in
    }, CLICK_PAUSE_MS);
  };

  return (
    <section className="w-full bg-[#f3f3f3]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* IMAGE À GAUCHE */}
          <div className="lg:col-span-6">
            <div
              className={`relative h-[360px] sm:h-[460px] lg:h-[560px] rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,.12)]
                          transition-opacity duration-300 ${isFading ? "opacity-0" : "opacity-100"}`}
            >
              <Image
                key={current.image}           // force le rafraîchissement sur changement
                src={current.image}
                alt={current.title}
                fill
                className="object-cover"
                priority={false}
              />
            </div>
          </div>

          {/* LISTE & TEXTE À DROITE */}
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[.2em] text-black/60 mb-4">CATÉGORIES</p>

            <h2 className="text-3xl md:text-5xl font-light leading-tight text-[#1f1f1f] mb-8">
              Des ensembles pensés pour chaque mouvement, chaque style, chaque femme.
            </h2>

            <div className="divide-y divide-black/10 rounded-2xl bg-white/70 ring-1 ring-black/5 overflow-hidden">
              {CATS.map((c, i) => {
                const isActive = i === active;
                const number = (i + 1).toString().padStart(2, "0");

                return (
                  <div key={c.key} className={isActive ? "bg-white" : ""}>
                    <button
                      type="button"
                      disabled={c.soon || isFading}
                      onClick={() => handlePick(i, c.soon)}
                      className={`w-full text-left px-5 md:px-6 py-5 md:py-6 flex items-start gap-4 md:gap-6
                         ${c.soon ? "opacity-50 cursor-not-allowed" : "hover:bg-black/[.03]"}`}
                    >
                      <span className="mt-1 text-sm tabular-nums text-black/60">{number}.</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className={`text-xl md:text-2xl ${isActive ? "font-medium" : "font-normal"}`}>
                            {c.title}
                          </span>
                          {c.soon && (
                            <span className="text-[11px] rounded-full border px-2 py-[2px] uppercase tracking-wide">
                              bientôt
                            </span>
                          )}
                        </div>
                        {isActive && (
                          <p className="mt-3 text-[15px] leading-7 text-black/70">{c.description}</p>
                        )}
                      </div>

                      {!c.soon && isActive && c.href && (
                        <Link
                          href={c.href}
                          className="shrink-0 h-10 w-10 rounded-full border grid place-items-center hover:bg-black/5"
                          aria-label={`Voir ${c.title}`}
                        >
                          <span className="-mt-[1px] text-lg">→</span>
                        </Link>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
