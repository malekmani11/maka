// src/app/collections/CollectionPage.tsx
import { PRODUCTS, type Product } from "@/data/products";
import ProductCard from "@/components/ProductCard"; // adapte le chemin si besoin
import SortSelect from "./SortSelect";
import FiltersSidebar from "./FiltersSidebar"  // <- important

// ---- types à exporter
export type SortKey = "best" | "price-asc" | "price-desc" | "new";

export type Search = {
  color?: string;
  inStock?: "1";           // on force "1" uniquement si coché
  min?: string;
  max?: string;
  sort?: SortKey;
};

// utile pour valider le sort
export const SORT_KEYS: SortKey[] = ["best", "price-asc", "price-desc", "new"];


function getPriceRangeForTag(tag: string) {
  const list = PRODUCTS.filter((p) => p.tags?.includes(tag));
  const prices = list.map((p) => p.price);
  const min = prices.length ? Math.min(...prices) : 0;
  const max = prices.length ? Math.max(...prices) : 0;
  return { min, max };
}

function isAvailable(p: Product) {
  // adapte à tes données : variants / stock / available
  if (Array.isArray(p.variants)) {
    return p.variants.some((v: any) => v?.inStock);
  }
  if (typeof (p as any).stock === "number") {
    return (p as any).stock > 0;
  }
  return !!(p as any).available;
}

function applyFiltersAndSort(tag: string, searchParams: Search) {
  let list = PRODUCTS.filter((p) => p.tags?.includes(tag));

  // couleur
  if (searchParams.color) {
    const c = searchParams.color.toLowerCase();
    list = list.filter((p) =>
      (p.colors ?? []).some((x) => x.name?.toLowerCase() === c)
    );
  }

  // disponibilité
  if (searchParams.inStock === "1") {
    list = list.filter((p) => isAvailable(p));
  }

  // prix
  const min = Number.isFinite(Number(searchParams.min))
    ? Number(searchParams.min)
    : undefined;

  const max = Number.isFinite(Number(searchParams.max))
    ? Number(searchParams.max)
    : undefined;

  if (min != null) list = list.filter((p) => p.price >= min);
  if (max != null) list = list.filter((p) => p.price <= max);

  // tri
  const sort = searchParams.sort ?? "best";
  switch (sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "new":
      // Si tu n’as pas createdAt, on utilise le badge “New” pour prioriser
      list = [...list].sort((a, b) => {
        const aNew = a.badge === "New" ? 1 : 0;
        const bNew = b.badge === "New" ? 1 : 0;
        if (bNew !== aNew) return bNew - aNew;

        const ad = new Date((a as any).createdAt ?? 0).getTime();
        const bd = new Date((b as any).createdAt ?? 0).getTime();
        return bd - ad;
      });
      break;
    default:
      // "best": rien à faire (ou logique “popularité” si tu as un champ)
      break;
  }

  return list;
}

export default function CollectionPage({
  tag,
  title,
  searchParams,
}: {
  tag: string; // "bra" | "leggings" | etc.
  title: string;
  searchParams: Search;
}) {
  const range = getPriceRangeForTag(tag);
  const products = applyFiltersAndSort(tag, searchParams);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* header + tri */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-semibold">{title}</h1>
        <SortSelect />
      </div>

      {/* 2 colonnes dès md : sidebar à gauche, produits à droite */}
      <div className="grid grid-cols-1 md:grid-cols-[260px,1fr] gap-8">
        <FiltersSidebar tag={tag} range={range} searchParams={searchParams} />

        <div>
          <div className="text-sm text-gray-500 mb-3">
            {products.length} produit{products.length > 1 ? "s" : ""}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((p) => (
              <ProductCard key={p.handle} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
