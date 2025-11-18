"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const OPTIONS = [
  { value: "best", label: "Meilleures ventes" },
  { value: "price-asc", label: "Prix : du plus bas au plus élevé" },
  { value: "price-desc", label: "Prix : du plus élevé au plus bas" },
  { value: "new", label: "Nouveautés" },
];

export default function SortSelect() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get("sort") || "best";

  const onChange = (value: string) => {
    const sp = new URLSearchParams(params);
    if (!value || value === "best") sp.delete("sort");
    else sp.set("sort", value);
    router.replace(`${pathname}?${sp.toString()}`);
  };

  return (
    <select
      value={active}
      onChange={(e) => onChange(e.target.value)}
      className="border rounded px-3 py-2 text-sm"
      aria-label="Trier"
    >
      {OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
