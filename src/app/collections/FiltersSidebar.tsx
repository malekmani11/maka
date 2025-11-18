// src/app/collections/FiltersSidebar.tsx
"use client";

import CollectionsColorFilter from "@/components/CollectionsColorFilter";
import FiltersAvailability from "./FilterAvailability";
import FiltersPrice from "./FiltersPrice";
import { PRODUCTS } from "@/data/products";

type Search = {
  color?: string;
  inStock?: string;
  min?: string;
  max?: string;
  sort?: string;
};

export default function FiltersSidebar({
  tag,
  range,
  searchParams,
}: {
  tag: string;
  range: { min: number; max: number };
  searchParams: Search;
}) {
  const listForColors = PRODUCTS.filter((p) => p.tags?.includes(tag));

  const valueMin = Number.isFinite(Number(searchParams.min))
    ? Number(searchParams.min)
    : range.min;

  const valueMax = Number.isFinite(Number(searchParams.max))
    ? Number(searchParams.max)
    : range.max;

  return (
    <aside className="md:sticky top-28 space-y-8">
      <section>
        <h3 className="font-medium text-gray-900 mb-3">Couleur :</h3>
        <CollectionsColorFilter products={listForColors} />
      </section>

      <section>
        <h3 className="font-medium text-gray-900 mb-3">AVAILABILITY</h3>
        <FiltersAvailability />
      </section>

      <section>
        <h3 className="font-medium text-gray-900 mb-3">PRICE</h3>
        <FiltersPrice
          min={range.min}
          max={range.max}
          valueMin={valueMin}
          valueMax={valueMax}
        />
      </section>
    </aside>
  );
}
