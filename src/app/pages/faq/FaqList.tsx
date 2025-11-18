// src/app/pages/faq/FaqList.tsx
"use client";

import { useState } from "react";

export type Faq = { q: string; a: string };

export default function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-gray-200">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="py-4">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between py-2 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-lg md:text-xl font-medium text-gray-900">
                {it.q}
              </span>
              <span
                className={`grid place-items-center h-6 w-6 rounded-full border text-gray-700 transition ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden
              >
                +
              </span>
            </button>
            {isOpen && (
              <p className="mt-2 text-gray-700 leading-relaxed">{it.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
