"use client";

type SortKey = "best" | "price_asc" | "price_desc" | "title_asc" | "title_desc";

export default function SortSelect({
  value,
  onChange,
}: {
  value: SortKey;
  onChange: (v: SortKey) => void;
}) {
  return (
    <select
      aria-label="Trier"
      className="h-10 rounded-lg border border-black/10 px-3 text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value as SortKey)}
    >
      <option value="best">Meilleures ventes</option>
      <option value="price_asc">Prix : croissant</option>
      <option value="price_desc">Prix : décroissant</option>
      <option value="title_asc">Nom : A → Z</option>
      <option value="title_desc">Nom : Z → A</option>
    </select>
  );
}
