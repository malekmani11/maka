import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { formatEuroBefore } from "@/lib/format";

export default function FeaturedHighlight() {
  const alya =
    PRODUCTS.find(p => p.handle === "alya-leggings") ??
    PRODUCTS.find(p => p.tags.includes("leggings")) ??
    PRODUCTS[0];

  // 👉 p9 en couverture à gauche
  const leftImg = "/mock/p9.jpg";
  // carte: garde p9 ou mets l'image produit
  const cardImg = alya?.images?.[0] ?? "/mock/p8.jpg";

  const title = "ALYA – Legging taille haute gainant";
  const price = formatEuroBefore(alya?.price ?? 45);
  const blurb =
    "Le legging ALYA redéfinit la performance et l’élégance. Conçu pour épouser vos formes et vous accompagner dans...";

  return (
    <section className="w-full bg-[#f7f6f5]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* BLOC GAUCHE (p9 en cover) */}
          <div className="relative lg:col-span-7">
            <div className="relative h-[360px] sm:h-[440px] lg:h-[560px] rounded-2xl overflow-hidden">
              <Image src={leftImg} alt="" fill className="object-cover" />
            </div>

            {/* Carte qui NE DÉBORDE PAS sur le texte */}
            <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-6 sm:left-10 lg:left-14">
              <div className="relative w-[320px] sm:w-[380px] lg:w-[420px] max-w-[62vw]
                              rounded-xl bg-white overflow-hidden ring-1 ring-black/5
                              shadow-[0_18px_60px_rgba(0,0,0,.18)]">
                <div className="relative aspect-[4/3]">
                  <Image src={cardImg} alt={alya?.title ?? 'Produit'} fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>

          {/* TEXTE À DROITE */}
          <div className="lg:col-span-5">
            <h3 className="text-4xl md:text-5xl font-light leading-tight text-[#222]">{title}</h3>
            <div className="mt-6 text-lg text-[#222]">{price}</div>
            <p className="mt-6 text-[17px] leading-7 text-[#3a3a3a] max-w-prose">{blurb}</p>
            <Link
              href={`/products/${alya?.handle ?? ""}`}
              className="mt-8 inline-flex items-center justify-center rounded-md bg-[#8F5B5E] px-7 py-3 text-white tracking-wide"
            >
              ACHETER
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
