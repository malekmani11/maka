import Link from "next/link";

type Review = {
  rating: number;               // 1–5
  quote: string;
  author: string;               // ex: "Léa, 24 ans"
  productTitle: string;         // ex: "MAKENA – Legging Taille..."
  productHref: string;          // ex: "/products/makena-leggings"
};

const REVIEWS: Review[] = [
  {
    rating: 5,
    quote:
      "MOVA, c’est comme si mon corps respirait enfin pendant l’entraînement. Franchement, ça fait du bien.",
    author: "Léa, 24 ans",
    productTitle: "MAKENA – Legging Taille Haute",
    productHref: "/products/alya-leggings",
  },
  {
    rating: 5,
    quote:
      "Le confort est fou, mais ce que j’adore, c’est le message de la marque. On sent qu’il y a de l’âme derrière.",
    author: "Sarah, 32 ans",
    productTitle: "ALYA – Legging Taille Haute",
    productHref: "/products/alya-leggings",
  },
  {
    rating: 5,
    quote:
      "Le tissu est incroyable, la coupe parfaite. Idéal pour mes séances — je recommande.",
    author: "Camille, coach sportive",
    productTitle: "MAKENA – T-Shirt Manches longues",
    productHref: "/products/makena-top",
  },
];

function Stars({ n = 5 }: { n?: number }) {
  return (
    <div aria-label={`${n} sur 5`} className="text-[18px] leading-none">
      {"★★★★★".slice(0, n)}
      <span className="text-black/25">
        {"★★★★★".slice(0, 5 - n)}
      </span>
    </div>
  );
}

export default function CommunityReviews() {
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

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <article key={i} className="flex flex-col gap-4">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
