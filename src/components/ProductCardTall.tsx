"use client";

import Image from "next/image";
import Link from "next/link";

export type Variant = { id: string; size: "XS"|"S"|"M"|"L"; inStock: boolean };
export type Product = {
  handle: string;
  title: string;
  price: number;
  images: string[];
  tags: string[];
  description: string;
  variants: Variant[];
  badge?: "New" | "Best seller";
};

function formatEuro(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2
  }).format(n);
}

export default function ProductCardTall({ product }: { product: Product }) {
  const inStock = product.variants?.some(v => v.inStock);

  return (
    <Link
      href={`/products/${product.handle}`}
      className="group block rounded-2xl overflow-hidden border border-black/10 bg-white"
    >
      <div className="relative w-full" style={{ aspectRatio: "3/4" }}>
        <Image
          src={product.images?.[0] ?? "/mock/p1.jpg"}
          alt={product.title}
          fill
          sizes="(min-width:1280px) 32vw, (min-width:1024px) 30vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          priority={false}
        />
        {!!product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-black/85 text-white text-xs px-3 py-1">
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[15px] font-medium line-clamp-2">{product.title}</h3>
          <span className="text-[15px] font-medium">{formatEuro(product.price)}</span>
        </div>

        <div className="mt-2 text-xs text-black/70">
          {inStock ? "En stock" : "Rupture de stock"}
        </div>
      </div>
    </Link>
  );
}
