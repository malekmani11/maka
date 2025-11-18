// src/components/collections/FiltersPrice.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function FiltersPrice({
  min,
  max,
  valueMin,
  valueMax,
}: {
  min: number;
  max: number;
  valueMin: number;
  valueMax: number;
}) {
  const router = useRouter();
  const params = useSearchParams();

  const [minV, setMinV] = useState<number>(valueMin);
  const [maxV, setMaxV] = useState<number>(valueMax);

  useEffect(() => setMinV(valueMin), [valueMin]);
  useEffect(() => setMaxV(valueMax), [valueMax]);

  const clampAndSync = (nextMin = minV, nextMax = maxV) => {
    // clamp + éviter croisement
    let _min = Math.max(min, Math.min(nextMin, max));
    let _max = Math.max(min, Math.min(nextMax, max));
    if (_min > _max) [_min, _max] = [_max, _min];

    setMinV(_min);
    setMaxV(_max);

    const sp = new URLSearchParams(params);
    sp.set("priceMin", String(_min));
    sp.set("priceMax", String(_max));
    router.replace(`/collections/all?${sp.toString()}`);
  };

  return (
    <div className="space-y-4">
      {/* sliders superposés (simple & robuste) */}
      <div className="relative h-6">
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={minV}
          onChange={(e) => clampAndSync(Number(e.target.value), maxV)}
          className="absolute inset-0 w-full appearance-none bg-transparent pointer-events-auto"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={maxV}
          onChange={(e) => clampAndSync(minV, Number(e.target.value))}
          className="absolute inset-0 w-full appearance-none bg-transparent pointer-events-auto"
        />
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[2px] bg-gray-300" />
      </div>

      {/* inputs numériques */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm">€</span>
          <input
            type="number"
            className="w-20 rounded border px-2 py-1 text-sm"
            value={minV}
            min={min}
            max={maxV}
            onChange={(e) => setMinV(Number(e.target.value))}
            onBlur={() => clampAndSync(minV, maxV)}
          />
        </div>
        <span className="text-sm text-gray-500">à</span>
        <div className="flex items-center gap-2">
          <span className="text-sm">€</span>
          <input
            type="number"
            className="w-20 rounded border px-2 py-1 text-sm"
            value={maxV}
            min={minV}
            max={max}
            onChange={(e) => setMaxV(Number(e.target.value))}
            onBlur={() => clampAndSync(minV, maxV)}
          />
        </div>
      </div>
    </div>
  );
}
