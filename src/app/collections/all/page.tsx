// src/app/collections/all/page.tsx
import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard"; // ou ProductCardTall si c'est celui que tu utilises
import SortSelect from "../SortSelect";
import CollectionsColorFilter from "@/components/CollectionsColorFilter";
import FiltersAvailability from "../FilterAvailability";
import FiltersPrice from "../FiltersPrice";

export const metadata: Metadata = {
  title: "Toutes les brassières – MAKA",
};

// --- Tri autorisé
type SortKey = "best" | "priceAsc" | "priceDesc" | "new";

// --- type des query params attendus (aligné avec tes composants)
type AllSearchParams = {
  sort?: string;       // ex: "best" | "priceAsc" | "priceDesc" | "new"
  color?: string;      // ex: "Black"
  stock?: string;      // "1" si coché
  priceMin?: string;   // ex: "29"
  priceMax?: string;   // ex: "55"
};

// gardien de type pour le tri
const isSortKey = (v: unknown): v is SortKey =>
  v === "best" || v === "priceAsc" || v === "priceDesc" || v === "new";

export default function AllCollectionsPage({
  searchParams,
}: {
  searchParams: AllSearchParams;
}) {
  // --- lecture & normalisation des params
  const color = (searchParams.color ?? "").trim();
  const inStockOnly = searchParams.stock === "1";

  const rawMin = Number.isFinite(Number(searchParams.priceMin))
    ? Number(searchParams.priceMin)
    : undefined;
  const rawMax = Number.isFinite(Number(searchParams.priceMax))
    ? Number(searchParams.priceMax)
    : undefined;

  // Bornes globales prix
  const minPrice = Math.min(...PRODUCTS.map((p) => p.price));
  const maxPrice = Math.max(...PRODUCTS.map((p) => p.price));
  const priceMin = rawMin ?? minPrice;
  const priceMax = rawMax ?? maxPrice;

  // ---- filtrage
  let filtered = PRODUCTS.filter((p) => {
    const okColor =
      !color ||
      (p.colors ?? []).some(
        (c) => c.name.toLowerCase() === color.toLowerCase()
      );
    const okStock = !inStockOnly || p.variants?.some((v) => v.inStock);
    const okPrice = p.price >= priceMin && p.price <= priceMax;
    return okColor && okStock && okPrice;
  });

  // ---- tri (avec validation)
  const rawSort = searchParams.sort;
  const sort: SortKey = isSortKey(rawSort) ? rawSort : "best";

  if (sort === "priceAsc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "priceDesc") filtered.sort((a, b) => b.price - a.price);
  if (sort === "new") {
    // exemple: remonter les produits avec badge "New"
    filtered = [
      ...filtered.filter((p) => p.badge === "New"),
      ...filtered.filter((p) => p.badge !== "New"),
    ];
  }
  // "best" = tri par défaut: pas de tri ou tri custom, à ta guise

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-semibold">
          Toutes les brassières
        </h1>

        {/* Select de tri */}
        <SortSelect />
      </div>

      {/* pastilles couleur */}
      <div className="flex items-center gap-4 mb-6">
        <CollectionsColorFilter products={PRODUCTS} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Sidebar filtres */}
        <aside className="md:col-span-3 space-y-8">
          <section>
            <h3 className="font-medium text-gray-900 mb-3">AVAILABILITY</h3>
            <FiltersAvailability />
          </section>

          <section>
            <h3 className="font-medium text-gray-900 mb-3">PRICE</h3>
            <FiltersPrice
              min={minPrice}
              max={maxPrice}
              valueMin={priceMin}
              valueMax={priceMax}
            />
          </section>
        </aside>

        {/* Grille produits */}
        <main className="md:col-span-9">
          <div className="text-sm text-gray-600 mb-4">
            {filtered.length} produit{filtered.length > 1 ? "s" : ""}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
