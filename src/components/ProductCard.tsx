import Link from "next/link";
import { formatEuroBefore } from "@/lib/format";
import type { Product } from "@/data/products";
import SwatchDots from "./SwatchDots";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.handle}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/25 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
        <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-6 md:bottom-8 opacity-100 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300">
          <span className="inline-block bg-white text-gray-900 text-sm px-6 py-3 shadow-sm">
            CONSULTER LE PRODUIT
          </span>
        </span>
      </div>

      <div className="mt-3 space-y-1">
        <h3 className="text-[15px] leading-5 text-[#1a1a1a] font-medium">{product.title}</h3>
        <div className="text-[15px] text-[#1a1a1a]">{formatEuroBefore(product.price)}</div>
        <SwatchDots colors={product.colors ?? []} />
      </div>
    </Link>
  );
}
