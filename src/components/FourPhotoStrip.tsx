import Image from "next/image";
import Link from "next/link";

type Item = {
  src: string;
  alt?: string;
  href?: string;
};

type Props = {
  /** Nom historique ou recommandé */
  items?: Item[];
  /** Alias pratique si tu avais déjà "images" dans d'autres fichiers */
  images?: Item[];
  /** Hauteur MEDIUM (tu peux ajuster ici pour tous les écrans) */
  hClass?: string; // ex: "h-[300px] md:h-[340px] lg:h-[380px]"
};

const DEFAULT_ITEMS: Item[] = [
  { src: "/mock/p11.jpg", alt: "Look 1" },
  { src: "/mock/p13.jpg", alt: "Look 2" },
  { src: "/mock/p14.jpg", alt: "Look 3" },
  { src: "/mock/p15.jpg", alt: "Look 4" },
];

export default function FourPhotoStripMedium({
  items,
  images,
  hClass = "h-[300px] md:h-[340px] lg:h-[380px]",
}: Props) {
  // Priorité: items -> images -> defaults
  const list = items ?? images ?? DEFAULT_ITEMS;

  return (
    <section className="max-w-7xl mx-auto w-full px-4 py-12 md:py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {list.map((it, i) => {
          const content = (
            <div className="relative overflow-hidden rounded-2xl bg-gray-100">
              {/* Hauteur MEDIUM contrôlée ici */}
              <div className={`relative w-full ${hClass}`}>
                <Image
                  src={it.src}
                  alt={it.alt ?? `look ${i + 1}`}
                  fill
                  priority={i === 0}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 50vw"
                />
              </div>
            </div>
          );

          return it.href ? (
            <Link key={`${it.src}-${i}`} href={it.href} className="block">
              {content}
            </Link>
          ) : (
            <div key={`${it.src}-${i}`}>{content}</div>
          );
        })}
      </div>
    </section>
  );
}
