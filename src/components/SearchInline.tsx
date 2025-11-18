// src/components/SearchInline.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PRODUCTS } from "@/data/products";
import Link from "next/link";
import Image from "next/image";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function SearchInline({ open, onClose }: Props) {
  const [term, setTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input à l’ouverture
  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  // Fermer avec ESC
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Filtrage en mémoire
  const results = useMemo(() => {
    const q = term.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => {
      const hay =
        `${p.title} ${p.description ?? ""} ${(p.tags ?? []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 20);
  }, [term]);

  if (!open) return null;

  return (
    <>
      {/* bandeau (sous la navbar) */}
      <div className="fixed inset-x-0 top-16 z-[60] bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4 py-3">
            {/* icône loupe */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              className="text-gray-500 shrink-0"
            >
              <path
                fill="currentColor"
                d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14Z"
              />
            </svg>

            {/* champ */}
            <input
              ref={inputRef}
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Chercher"
              aria-label="Chercher"
              className="flex-1 bg-transparent outline-none text-[16px] placeholder:text-gray-400"
            />

            {/* fermer */}
            <button
              onClick={onClose}
              aria-label="Fermer la recherche"
              className="rounded p-1.5 hover:bg-gray-100"
            >
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="m12 10.585l4.95-4.95l1.414 1.414l-4.95 4.95l4.95 4.95l-1.414 1.414l-4.95-4.95l-4.95 4.95L5.636 16l4.95-4.95l-4.95-4.95L7.05 5.636z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ligne fine sous l’input (facultatif) */}
      <div className="fixed inset-x-0 top-[calc(4rem+45px)] z-[59] border-b" />

      {/* résultats horizontaux */}
      <div className="fixed inset-x-0 top-[calc(4rem+46px)] z-[58] bg-white/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4">
          {term.trim() === "" ? (
            <p className="text-sm text-gray-600">
              Tapez votre recherche puis appuyez sur Entrée.
            </p>
          ) : results.length === 0 ? (
            <p className="text-sm text-gray-600">Aucun résultat pour “{term}”.</p>
          ) : (
            <div className="overflow-x-auto scrollbar-thin">
              <div className="flex gap-4 pb-2">
                {results.map((p) => (
                  <Link
                    key={p.handle}
                    href={`/products/${p.handle}`}
                    className="min-w-[180px] w-[180px] shrink-0 rounded-lg border bg-white hover:shadow-sm"
                    onClick={onClose}
                  >
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-t-lg">
                      <Image
                        src={p.images?.[0] ?? "/mock/p11.jpg"}
                        alt={p.title}
                        fill
                        className="object-cover"
                        sizes="180px"
                      />
                    </div>
                    <div className="p-2">
                      <div className="text-sm font-medium line-clamp-2">{p.title}</div>
                      <div className="text-sm text-gray-500 mt-1">{p.price}€</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
