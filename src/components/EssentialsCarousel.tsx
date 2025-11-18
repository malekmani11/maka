"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo, useCallback, useEffect } from "react";
import { PRODUCTS } from "@/data/products";
import { formatEuroBefore } from "@/lib/format";

type Slide = {
  title: string;
  price: string;
  blurb: string;
  href: string;
  cover: string;   // image de couverture (gauche)
  card: string;    // image de la petite carte (optionnel)
};

export default function EssentialsCarousel() {
  // ---- 1) Sélectionne les produits à mettre en avant
  // tu peux lister des handles précis si tu veux contrôler l’ordre :
  const essentialsHandles = ["alya-leggings", "makena-bra", "mova-top-teal", "luna-jacket", "mika-bag"];

  const picks = useMemo(() => {
    const byHandle = essentialsHandles
      .map(h => PRODUCTS.find(p => p.handle === h))
      .filter(Boolean);

    const fallback = PRODUCTS.slice(0, 5);
    const list = (byHandle.length ? byHandle : fallback).slice(0, 5);

    const slides: Slide[] = list.map(p => ({
      title: p!.title,
      price: formatEuroBefore(p!.price),
      blurb:
        p!.description?.slice(0, 140) + (p!.description && p!.description.length > 140 ? "…" : "") ||
        "Pièce essentielle, conçue pour la performance et le confort au quotidien.",
      href: `/products/${p!.handle}`,
      // 👉 cover à gauche : si tu veux forcer p9 partout, remplace par "/mock/p9.jpg"
      cover: p!.images?.[1] ?? p!.images?.[0] ?? "/mock/p9.jpg",
      // 👉 image secondaire (carte) : ici on met la 1ère image produit
      card: p!.images?.[0] ?? "/mock/p9.jpg",
    }));

    return slides;
  }, []);

  // ---- 2) État & nav
  const [idx, setIdx] = useState(0);
  const count = picks.length;

  const next = useCallback(() => setIdx(i => (i + 1) % count), [count]);
  const prev = useCallback(() => setIdx(i => (i - 1 + count) % count), [count]);

  // flèches clavier
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return (
    <section className="w-full bg-[#f7f6f5]" aria-label="Nos essentiels">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-14 lg:py-20">
        {/* Titre + flèches */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-semibold">Nos essentiels</h2>
          <div className="flex gap-2">
            <button
              aria-label="Précédent"
              onClick={prev}
              className="h-10 w-10 rounded-full border border-black/15 bg-white hover:bg-black/5"
            >
              ◀
            </button>
            <button
              aria-label="Suivant"
              onClick={next}
              className="h-10 w-10 rounded-full border border-black/15 bg-white hover:bg-black/5"
            >
              ▶
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${idx * 100}%)` }}
          >
            {picks.map((s, i) => (
              <div key={i} className="w-full shrink-0">
                {/* Slide layout = même style que ta section ALYA */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  {/* Image de couverture à gauche */}
                  <div className="relative lg:col-span-7">
                    <div className="relative h-[360px] sm:h-[440px] lg:h-[560px] rounded-2xl overflow-hidden">
                      <Image src={s.cover} alt="" fill className="object-cover" />
                    </div>

                    {/* Petite carte optionnelle – ancrée sans chevaucher le texte */}
                    <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-6 sm:left-10 lg:left-14">
                      <div className="relative w-[320px] sm:w-[380px] lg:w-[420px] max-w-[62vw]
                                      rounded-xl bg-white overflow-hidden ring-1 ring-black/5
                                      shadow-[0_18px_60px_rgba(0,0,0,.18)]">
                        <div className="relative aspect-[4/3]">
                          <Image src={s.card} alt={s.title} fill className="object-cover" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Texte à droite */}
                  <div className="lg:col-span-5">
                    <h3 className="text-4xl md:text-5xl font-light leading-tight text-[#222]">
                      {s.title}
                    </h3>
                    <div className="mt-6 text-lg text-[#222]">{s.price}</div>
                    <p className="mt-6 text-[17px] leading-7 text-[#3a3a3a] max-w-prose">
                      {s.blurb}
                    </p>
                    <Link
                      href={s.href}
                      className="mt-8 inline-flex items-center justify-center rounded-md bg-[#8F5B5E] px-7 py-3 text-white tracking-wide"
                    >
                      ACHETER
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="mt-8 flex justify-center gap-2">
            {picks.map((_, i) => (
              <button
                key={i}
                aria-label={`Aller au slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-2.5 w-2.5 rounded-full ${
                  i === idx ? "bg-black" : "bg-black/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
