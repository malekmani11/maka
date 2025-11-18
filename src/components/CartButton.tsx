"use client";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function CartButton() {
  const open = useCart((s) => s.open);
  const count = useCart((s) => s.count());
  return (
    <button onClick={open} aria-label="Cart" className="relative">
      <ShoppingBag />
      {count > 0 && (
        <span className="absolute -top-2 -right-2 text-[10px] rounded-full bg-black text-white px-1.5 py-0.5">
          {count}
        </span>
      )}
    </button>
  );
}
