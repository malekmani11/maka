// src/app/collections/leggings/page.tsx
import CollectionPage, { type Search, SORT_KEYS } from "../CollectionPage";

export default function LeggingsPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const norm: Search = {
    color: typeof searchParams.color === "string" ? searchParams.color : undefined,
    inStock: searchParams.inStock === "1" ? "1" : undefined,
    min: typeof searchParams.min === "string" ? searchParams.min : undefined,
    max: typeof searchParams.max === "string" ? searchParams.max : undefined,
    sort:
      typeof searchParams.sort === "string" &&
      SORT_KEYS.includes(searchParams.sort as any)
        ? (searchParams.sort as Search["sort"])
        : undefined,
  };

  return (
    <CollectionPage
      tag="leggings"
      title="Tous les leggings"
      searchParams={norm}
    />
  );
}
