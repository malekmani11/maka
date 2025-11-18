// src/components/collections/FiltersAvailability.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { PRODUCTS } from "@/data/products";

export default function FiltersAvailability() {
  const router = useRouter();
  const params = useSearchParams();
  const inStockOnly = params.get("stock") === "1";

  const inStockCount = PRODUCTS.filter((p) =>
    p.variants.some((v) => v.inStock)
  ).length;
  const outCount = PRODUCTS.length - inStockCount;

  const toggle = () => {
    const sp = new URLSearchParams(params);
    if (inStockOnly) sp.delete("stock");
    else sp.set("stock", "1");
    router.replace(`/collections/all?${sp.toString()}`);
  };

  return (
    <div className="space-y-3">
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          className="h-4 w-4"
          checked={inStockOnly}
          onChange={toggle}
        />
        <span className="text-sm">En stock ({inStockCount})</span>
      </label>

      {/* Optionnel : rupture de stock (juste un label indicatif) */}
      <div className="text-sm text-gray-500 ml-7">
        En rupture de stock ({outCount})
      </div>
    </div>
  );
}
