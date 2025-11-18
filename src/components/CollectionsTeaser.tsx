import Image from "next/image";
import Link from "next/link";
import SectionTitle from "./SectionTitle";

type Tile = { href: string; src: string; label: string };

const tiles: Tile[] = [
  { href: "/collections/bra",       src: "/mock/p1.jpg", label: "Bra" },
  { href: "/collections/leggings",  src: "/mock/p2.jpg", label: "Leggings" },
  { href: "/collections/top",       src: "/mock/p3.jpg", label: "Tops" },
];

export default function CollectionsTeaser() {
  return (
    <section className="max-w-7xl mx-auto w-full px-4 py-12 md:py-16">
      <SectionTitle>All collections</SectionTitle>

      <div className="grid gap-4 md:gap-6 md:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.href} href={t.href} className="group block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">
              <Image src={t.src} alt={t.label} fill className="object-cover transition-transform group-hover:scale-105" />
            </div>
            <div className="mt-3 text-sm font-medium">{t.label}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
