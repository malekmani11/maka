import Image from "next/image";
import Link from "next/link";

type Size = "sm" | "md" | "lg";

const HEIGHT: Record<Size, string> = {
  sm: "h-[clamp(240px,32svh,380px)]",
  md: "h-[clamp(300px,38svh,460px)]",   // ← même hauteur que ton Hero / cartes
  lg: "h-[clamp(360px,48svh,560px)]",
};

type Props = {
  bg?: string;              // image de fond
  instagram?: string;       // lien IG
  tiktok?: string;          // lien TikTok
  hashtag?: string;         // ex: #MakaActivewear
  height?: Size;            // sm | md | lg (par défaut md)
};

export default function CommunityJoin({
  bg = "/mock/moda.jpg",
  instagram = "https://www.instagram.com/makaactivewear",
  tiktok = "https://www.tiktok.com/@makaactivewear",
  hashtag = "#MakaActivewear",
  height = "md",
}: Props) {
  return (
    <section className="py-6">
      <div className="max-w-6xl mx-auto px-4">
        {/* cadre identique aux autres blocs */}
        <div className="relative rounded-2xl border overflow-hidden bg-white">
          {/* conteneur qui impose la hauteur cohérente */}
          <div className={`relative ${HEIGHT[height]}`}>
            {/* image de fond */}
            <Image
              src={bg}
              alt="Rejoignez la communauté MAKA"
              fill
              priority={false}
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 1024px"
            />

            {/* overlay pour la lisibilité */}
            <div className="absolute inset-0 bg-black/45" />

            {/* contenu */}
            <div className="absolute inset-0 flex items-center justify-center px-4">
              <div className="max-w-4xl text-center text-white">
                <p className="text-xs md:text-sm tracking-[.25em] uppercase mb-2">
                  MOVERS CLUB
                </p>

                <h2 className="text-2xl md:text-3xl lg:text-4xl leading-tight font-light mb-3">
                  REJOIGNEZ LA COMMUNAUTÉ{" "}
                  <em className="not-italic font-medium">MAKA</em>.
                </h2>

                <p className="text-sm md:text-base opacity-95">
                  Partagez vos looks et vos mouvements avec le hashtag{" "}
                  <span className="font-semibold">{hashtag}</span> sur Instagram & TikTok.
                  Votre énergie nous inspire chaque jour.
                </p>

                {/* CTA */}
                <div className="mt-6 flex items-center justify-center gap-3 md:gap-4">
                  <Link
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/70 px-5 py-2.5
                               hover:bg-white hover:text-black transition-colors"
                    aria-label="Rejoindre MAKA sur Instagram"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zM18 6.25a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
                    </svg>
                    Instagram
                  </Link>

                  <Link
                    href={tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/70 px-5 py-2.5
                               hover:bg-white hover:text-black transition-colors"
                    aria-label="Rejoindre MAKA sur TikTok"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M21 8.5a7.6 7.6 0 0 1-4.5-1.5v7.2a6.2 6.2 0 1 1-6.2-6.2 6.3 6.3 0 0 1 1.3.14V10a3.7 3.7 0 1 0 2.7 3.53V2h2.3A5.3 5.3 0 0 0 21 5.3z" />
                    </svg>
                    TikTok
                  </Link>
                </div>
              </div>
            </div>
          </div>
          {/* fin conteneur hauteur */}
        </div>
      </div>
    </section>
  );
}
