"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PRODUCTS } from "@/data/products";

type Color = { name: string; hex: string };

const COLORS: Color[] = Array.from(
  PRODUCTS.reduce((map, p) => {
    (p.colors ?? []).forEach((c) => {
      if (!map.has(c.name)) map.set(c.name, c.hex);
    });
    return map;
  }, new Map<string, string>())
).map(([name, hex]) => ({ name, hex }));

export default function CollectionsColorFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get("color") || "";

  const setColor = (name?: string) => {
    const sp = new URLSearchParams(params);
    if (!name) sp.delete("color");
    else sp.set("color", name);
    router.replace(`${pathname}?${sp.toString()}`);
  };

  return (
    <div>
      <div className="text-sm text-gray-700 mb-2">Couleur :</div>
      <div className="flex items-center gap-3 flex-wrap">
        {COLORS.map((c) => {
          const selected = active === c.name;
          return (
            <button
              key={c.name}
              onClick={() => setColor(selected ? undefined : c.name)}
              className={`h-6 w-6 rounded-full ring-1 ring-black/10 ${
                selected ? "ring-2 ring-offset-2 ring-black" : ""
              }`}
              style={{ backgroundColor: c.hex }}
              title={c.name}
              aria-pressed={selected}
            />
          );
        })}
        {active && (
          <button
            onClick={() => setColor(undefined)}
            className="text-xs underline ml-1"
          >
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  );
}
