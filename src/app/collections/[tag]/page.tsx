// src/app/collections/[tag]/page.tsx
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import CollectionsColorFilter from "@/components/CollectionsColorFilter";

const TITRES: Record<string, string> = {
  bra: "Bras",
  leggings: "Leggings",
};

export default function TagCollectionPage({
  params,
  searchParams,
}: {
  params: { tag: string };
  searchParams: { color?: string };
}) {
  const tag = params.tag.toLowerCase();      // ex: "bra"
  const color = searchParams.color;

  let list = PRODUCTS.filter((p) => p.tags.includes(tag));
  if (color) {
    list = list.filter((p) => (p.colors ?? []).some((c) => c.name === color));
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <header className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-semibold">
          {TITRES[tag] ?? tag}
        </h1>
        <CollectionsColorFilter />
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {list.map((p) => (
          <ProductCard key={p.handle} product={p} />
        ))}
      </div>
    </div>
  );
}
