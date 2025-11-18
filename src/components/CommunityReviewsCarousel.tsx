"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Review = {
  rating: number;      // 1..5
  quote: string;
  author: string;
  productTitle: string;
  productHref: string;
};

const REVIEWS: Review[] = [
  {
    rating: 5,
    quote: "MOVA, c’est comme si mon corps respirait enfin pendant l’entraînement. Franchement, ça change tout.",
    author: "Léa, 24 ans",
    productTitle: "MAKENA – Legging Taille Haute",
    productHref: "/products/makena-leggings",
  },
  {
    rating: 5,
    quote: "Le confort est fou, et on sent qu’il y a une vraie âme derrière la marque.",
    author: "Sarah, 32 ans",
    productTitle: "ALYA – Legging Taille Haute",
    productHref: "/products/alya-leggings",
  },
  {
    rating: 5,
    quote: "Le tissu est incroyable, la coupe parfaite. Idéal pour mes séances.",
    author: "Camille, coach sportive",
    productTitle: "MAKENA – T-Shirt manches longues",
    productHref: "/products/makena-top",
  },
  {
    rating: 5,
    quote: "Soutien impeccable, respirant, je ne porte plus que ça.",
    author: "Nesrine, 27 ans",
    productTitle: "ZAYA – Brassière maintien élevé",
    productHref: "/products/zaya-bra",
  },
  {
    rating: 4,
    quote: "Super maintien et liberté de mouvement. J’adore.",
    author: "Imen, 29 ans",
    productTitle: "NOOR – Legging compressif",
    productHref: "/products/noor-leggings",
  },
  {
    rating: 5,
    quote: "Qualité top et silhouette canon sans effort.",
    author: "Meriem, 26 ans",
    productTitle: "LUNA – Veste zippée",
    productHref: "/products/luna-jacket",
  },
];

function Stars({ n = 5 }: { n?: number }) {
  return (
    <div aria-label={`${n} sur 5`} className="text-[18px] leading-none">
      {"★★★★★".slice(0, n)}
      <span className="text-black/25">{"★★★★★".slice(0, 5 - n)}</span>
    </div>
  );
}

export default function CommunityReviewsCarousel({
  autoplayMs = 3500,
}: {
  autoplayMs?: number;
}) {
  // Détecte combien de cartes on montre (1/2/3) selon la largeur
  const getPerView = () =>
    typeof window === "undefined"
      ? 1
      : window.innerWidth >= 1024
      ? 3
      : window.innerWidth >= 768
      ? 2
      : 1;

  const [perView, setPerView] = useState<number>(getPerView());
  useEffect(() => {
    const onResize = () => setPerView(getPerView());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // On clone les premiers éléments pour créer la boucle infinie
  const slides = useMemo(
    () => [...REVIEWS, ...REVIEWS.slice(0, perView)],
    [perView]
  );

  const [index, setIndex] = useState(0);
  const [isHover, setHover] = useState(false);
  const [animate, setAnimate] = useState(true); // active la transition CSS
  const trackRef = useRef<HTMLDivElement>(null);

  // Autoplay
  useEffect(() => {
    if (isHover) return;
    const t = setInterval(() => next(), autoplayMs);
    return () => clearInterval(t);
  }, [index, isHover, autoplayMs, perView]);

  // Si on atteint les clones, on “téléporte” sans animation
  const onTransitionEnd = () => {
    if (index >= REVIEWS.length) {
      setAnimate(false);
      setIndex(0);
      // on relance l’animation au prochain tick
      requestAnimationFrame(() => setAnimate(true));
    }
  };

  const next = () => setIndex((i) => i + 1);
  const prev = () =>
    setIndex((i) =>
      i === 0 ? REVIEWS.length - 1 : i - 1
    );

  // largeur d’un slide (en %) : 100 / perView
  const slideW = 100 / perView;
  const translate = -(index * slideW);

  return (
    <section className="w-full bg-[#f6f6f6]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
        <header className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-light text-[#161616]">
            Ce que notre communauté en pense
          </h2>
          <p className="mt-4 text-[15px] md:text-base text-black/70">
            Leurs mots, leurs ressentis, leurs mouvements&nbsp;: c’est notre plus belle preuve d’impact.
          </p>
        </header>

        {/* Contrôles */}
        <div className="mt-8 flex items-center justify-end gap-2">
          <button
            onClick={prev}
            aria-label="Précédent"
            className="h-10 w-10 rounded-full border border-black/15 bg-white hover:bg-black/5"
          >
            ◀
          </button>
          <button
            onClick={next}
            aria-label="Suivant"
            className="h-10 w-10 rounded-full border border-black/15 bg-white hover:bg-black/5"
          >
            ▶
          </button>
        </div>

        {/* Carrousel */}
        <div
          className="relative mt-6 overflow-hidden"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <div
            ref={trackRef}
            onTransitionEnd={onTransitionEnd}
            className="flex"
            style={{
              width: `${(slides.length * 100) / perView}%`,
              transform: `translateX(${translate}%)`,
              transition: animate ? "transform 500ms ease" : "none",
            }}
          >
            {slides.map((r, i) => (
              <article
                key={i}
                className="px-4 md:px-5"
                style={{ width: `${slideW}%` }}
              >
                <div className="h-full flex flex-col gap-4 bg-white/70 rounded-2xl ring-1 ring-black/5 p-5">
                  <Stars n={r.rating} />
                  <blockquote className="text-[17px] leading-7 text-[#1f1f1f]">
                    “{r.quote}”
                  </blockquote>
                  <p className="text-sm text-black/70">{r.author}</p>
                  <Link
                    href={r.productHref}
                    className="mt-auto inline-block text-[15px] underline underline-offset-4"
                  >
                    {r.productTitle}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
