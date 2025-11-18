import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import FavoritesSplit from "@/components/FavoritesSplit";
import EssentialsCarousel from "@/components/EssentialsCarousel";
import CategoriesShowcase from "@/components/CategoriesShowCase";
import PromoStrip from "@/components/PromoStrip";
import CommunityJoin from "@/components/CommunityJoin";
import CommunityReviewsCarousel from "@/components/CommunityReviewsCarousel";
import FourPhotoStrip from "@/components/FourPhotoStrip";
import Commitments from "@/components/Commitments";



export default function Home() {
  return (
    <>
 <section className="py-6">
      <div className="max-w-6xl mx-auto px-4">
        {/* Le cadre */}
        <div className="relative rounded-2xl border overflow-hidden bg-white">
          {/* Bloc image — taille du cadre contrôlée */}
          <div className="relative h-[clamp(260px,38svh,440px)]">
            {/* L'image occupe TOUT le cadre */}
            <Image
              src="/mock/moda.jpg"    // ← mets ici la photo que tu veux
              alt="MAKA Hero"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 1024px"
            />

            {/* Voile fondu pour lisibilité (facultatif, améliore le contraste du texte) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />

            {/* Overlay : contenu centré par-dessus l'image */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <h1 className="text-white text-2xl md:text-3xl font-semibold tracking-tight drop-shadow-md">
                feel yourself.
              </h1>

              <Link
                href="/collections/all"
                className="mt-4 inline-flex items-center rounded-full bg-white/95 hover:bg-white text-black px-5 py-2 text-sm shadow-md"
              >
                Shop now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>





      {/* Citation */}
      <section className="bg-[#f3f3f3]">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
          <p className="text-2xl md:text-[34px] leading-[1.35] text-[#222] font-light">
            « Des vêtements de sport conçus pour toutes les morphologies, qui allient maintien doux,
            confort absolu et style affirmé de la salle de sport à la vie quotidienne. »
          </p>
          <Link href="/pages/our-story" className="inline-block mt-8 text-sm md:text-base underline underline-offset-4">
            DÉCOUVRIR LA MARQUE
          </Link>
        </div>
      </section>

      {/* 1) ALL COLLECTIONS → grille de produits (prix + couleurs) */}
      <section className="max-w-7xl mx-auto w-full px-4 py-12 md:py-16">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold">All collections</h2>
            <div className="mt-2 h-[2px] w-16 bg-black/80" />
          </div>
          <Link href="/collections/all" className="text-sm underline">Voir tout</Link>
        </header>

        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {PRODUCTS.slice(0, 10).map((p) => (
            <ProductCard key={p.handle} product={p} />
          ))}
        </div>
      </section>

      <FavoritesSplit />
<EssentialsCarousel />
<CategoriesShowcase />
<PromoStrip />
<CommunityJoin
  bg="/mock/p12.jpg"
  instagram="https://www.instagram.com/makaactivewear"
  tiktok="https://www.tiktok.com/@makaactivewear"
  hashtag="#MakaActivewear"
/>
<CommunityReviewsCarousel />


<FourPhotoStrip
  items={[
    { src: "/mock/p11.jpg", alt: "Look 1" },
    { src: "/mock/p13.jpg", alt: "Look 2" },
    { src: "/mock/p14.jpg", alt: "Look 3" },
    { src: "/mock/p15.jpg", alt: "Look 4" },
  ]}
/>

<Commitments />

    </>
  );
}
