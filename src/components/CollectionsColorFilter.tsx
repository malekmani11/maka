// CollectionsColorFilter.tsx
"use client";
import { useRouter, useSearchParams } from "next/navigation";
import type { Product } from "@/data/products";

export default function CollectionsColorFilter({ products }: { products?: Product[] }){
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get("color") || "";

  // couleurs calculées à partir de "products" si fourni, sinon à partir de tous les produits
  const COLORS = (products ?? []).length
    ? Array.from(
        (products ?? []).reduce((m, p) => {
          (p.colors ?? []).forEach(c => m.set(c.name, c.hex));
          return m;
        }, new Map<string,string>())
      ).map(([name, hex]) => ({name, hex}))
    : /* fallback: toutes les couleurs globales comme tu l’avais */ [];

  const setColor = (name?: string) => {
    const sp = new URLSearchParams(params);
    if (!name) sp.delete("color");
    else sp.set("color", name);
    router.replace(`?${sp.toString()}`);
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-sm text-gray-700 mr-1">Couleur:</span>
      {COLORS.map(c => {
        const selected = active === c.name;
        return (
          <button
            key={c.name}
            onClick={() => setColor(selected ? undefined : c.name)}
            className={`h-6 w-6 rounded-full ring-1 ring-black/10 ${selected ? "ring-2 ring-offset-2 ring-black" : ""}`}
            style={{ backgroundColor: c.hex }}
            aria-pressed={selected}
            title={c.name}
          />
        );
      })}
      {active && (
        <button onClick={() => setColor(undefined)} className="text-sm underline ml-1">
          Réinitialiser
        </button>
      )}
    </div>
  );
}
