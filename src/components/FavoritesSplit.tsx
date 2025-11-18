import Image from "next/image";
import Link from "next/link";
import CircleBadge from "@/components/CircleBadge";
import { PRODUCTS } from "@/data/products";

export default function FavoritesSplit() {
  const best = PRODUCTS.find(p => p.badge === "Best seller") ?? PRODUCTS[0];

  return (
    <section className="max-w-[1400px] mx-auto w-full px-4 md:px-6 py-12 md:py-20">
      <div className="flex flex-col lg:flex-row items-stretch gap-8">
        {/* COLONNE GAUCHE = image + label BEST SELLER dessous */}
        <div className="flex-1 flex flex-col">
          <div className="relative h-[420px] md:h-[560px] lg:h-[620px] rounded-[28px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,.08)]">
            <Image src="/mock/p6.jpg" alt="Favorites left" fill className="object-cover" />
          </div>

          {/* BEST SELLER sous la photo */}
          <div className="mt-4 text-center">
            <Link href={`/products/${best.handle}`} className="inline-block">
              <span className="tracking-[.24em] text-xs md:text-sm text-[#1a1a1a]">
                BEST SELLER
              </span>
              <span className="block h-[3px] w-28 bg-[#1a1a1a] mx-auto mt-2 rounded-full" />
            </Link>
          </div>
        </div>

        {/* COLONNE DROITE = panneau favoris */}
        <div className="flex-1">
          <div className="h-full rounded-[28px] bg-[#8F5B5E] text-white px-8 md:px-12 py-10
                          flex flex-col items-center gap-6 shadow-[0_12px_40px_rgba(0,0,0,.16)]">
            <h2 className="text-4xl md:text-6xl font-light leading-tight text-center mt-2">
              Vos favoris du moment
            </h2>

            {/* Carte blanche avec visuel */}
            <div className="relative w-full max-w-[560px]">
              <div className="relative rounded-[16px] bg-white/98 ring-1 ring-black/5 overflow-hidden shadow-[0_14px_44px_rgba(0,0,0,.18)]">
                <div className="relative aspect-[3/4]">
                  <Image src="/mock/p7.jpg" alt="Favorite" fill className="object-contain" />
                </div>
              </div>

              {/* Badge circulaire */}
              <div className="absolute -top-10 -right-10">
                <CircleBadge size={150} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
