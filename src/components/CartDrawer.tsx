"use client";
import { useEffect, useMemo, useRef } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

const FREE_SHIPPING = 99; // € seuil livraison gratuite

export default function CartDrawer() {
  const { isOpen, close, items, remove, total, clear } = useCart();

  // Bloque le scroll et Ferme avec ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  // Incrément / Décrément quantité (sans modifier le store source)
  const inc = (id: string) => {
    useCart.setState((s) => ({
      items: s.items.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it)),
    }));
  };
  const dec = (id: string) => {
    useCart.setState((s) => {
      const it = s.items.find((x) => x.id === id);
      if (!it) return { items: s.items };
      if (it.qty <= 1) {
        return { items: s.items.filter((x) => x.id !== id) }; // retire l’article si qty irait à 0
      }
      return { items: s.items.map((x) => (x.id === id ? { ...x, qty: x.qty - 1 } : x)) };
    });
  };

  const subtotal = total();
  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING) * 100));

  // Focus de base sur le drawer quand ouvert (accessibilité légère)
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isOpen) panelRef.current?.focus();
  }, [isOpen]);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      {/* overlay */}
      <div
        className={`absolute inset-0 bg-black/30 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={close}
      />
      {/* drawer */}
      <aside
        ref={panelRef}
        tabIndex={-1}
        className={`absolute right-0 top-0 h-full w-full sm:w-[380px] bg-white shadow-xl transition-transform
                    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
      >
        <header className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">Your cart</h3>
          <button onClick={close} className="text-sm underline" aria-label="Close cart">
            Close
          </button>
        </header>

        {/* Bandeau livraison gratuite */}
        <div className="px-4 pt-4">
          <div className="rounded-xl bg-gray-100 p-3">
            {remaining > 0 ? (
              <p className="text-xs text-gray-700">
                Spend <strong>{formatPrice(remaining)}</strong> more to get <strong>free shipping</strong>.
              </p>
            ) : (
              <p className="text-xs text-gray-700">
                🎉 You’ve unlocked <strong>free shipping</strong>!
              </p>
            )}
            <div className="mt-2 h-2 w-full rounded-full bg-white/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-black transition-[width]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Liste des articles */}
        <div className="p-4 space-y-3 max-h-[55vh] overflow-auto">
          {items.length === 0 && <p className="text-sm text-gray-600">Your cart is empty.</p>}
          {items.map((i) => (
            <div key={i.id} className="flex gap-3">
              <div className="size-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                {i.image && <img src={i.image} alt={i.title} className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{i.title}</p>
                    <p className="text-xs text-gray-500">{formatPrice(i.price)}</p>
                  </div>
                  <button onClick={() => remove(i.id)} className="text-xs underline shrink-0">
                    Remove
                  </button>
                </div>

                {/* Contrôles quantité */}
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={() => dec(i.id)}
                    className="size-7 rounded-lg border grid place-items-center text-sm"
                    aria-label={`Decrease quantity for ${i.title}`}
                  >
                    −
                  </button>
                  <span className="min-w-6 text-center text-sm">{i.qty}</span>
                  <button
                    onClick={() => inc(i.id)}
                    className="size-7 rounded-lg border grid place-items-center text-sm"
                    aria-label={`Increase quantity for ${i.title}`}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="p-4 border-t space-y-3">
          <div className="flex items-center justify-between font-medium">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <a
            href="/collections/all"
            className="block text-center text-sm underline"
          >
            Continue shopping
          </a>

          <button className="w-full rounded-xl bg-black text-white py-3">Checkout</button>

          {items.length > 0 && (
            <button onClick={clear} className="w-full text-sm underline mt-1">
              Clear cart
            </button>
          )}
        </footer>
      </aside>
    </div>
  );
}
