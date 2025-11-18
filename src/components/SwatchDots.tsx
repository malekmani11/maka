// src/components/SwatchDots.tsx
import type { Color } from "@/data/products";

export default function SwatchDots({ colors = [] as Color[] }) {
  if (!colors.length) return null;
  return (
    <div className="mt-2 flex items-center gap-2">
      {colors.map((c) => (
        <span
          key={`${c.name}-${c.hex}`}
          title={c.name}
          className="inline-block h-4 w-4 rounded-full ring-1 ring-black/10"
          style={{ backgroundColor: c.hex }}
        />
      ))}
    </div>
  );
}
