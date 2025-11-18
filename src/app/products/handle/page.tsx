"use client";
import { useMemo, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart";

export default function ProductPage({ params }: { params: { handle: string }}) {
  const product = useMemo(() => PRODUCTS.find(p => p.handle === params.handle), [params.handle]);
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<"XS"|"S"|"M"|"L" | "">("");

  const add = useCart(s => s.add);

  if (!product) return <div className="max-w-7xl mx-auto px-4 py-12">Product not found.</div>;

  const selectedVar = product.variants.find(v => v.size === size);
  const canAdd = !!selectedVar && selectedVar.inStock;

  const onAdd = () => {
    if (!selectedVar) return;
    add({
      id: selectedVar.id,
      handle: product.handle,
      title: `${product.title} – ${selectedVar.size}`,
      price: product.price,
      qty: 1,
      image: product.images[0],
    });
  };

  return (
    <section className="max-w-7xl mx-auto w-full px-4 py-8 grid gap-8 lg:grid-cols-2">
      {/* Galerie */}
      <div>
        <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100">
          <img src={product.images[active]} alt={product.title} className="w-full h-full object-cover" />
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 grid grid-cols-5 gap-2">
            {product.images.map((img, i) => (
              <button key={i} onClick={()=>setActive(i)} className={`aspect-[3/4] rounded-lg overflow-hidden ${i===active ? "ring-2 ring-black" : ""}`}>
                <img src={img} alt={`${product.title} ${i+1}`} className="w-full h-full object-cover"/>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Infos */}
      <div>
        <h1 className="text-2xl font-semibold">{product.title}</h1>
        <div className="mt-2 text-lg">{formatPrice(product.price)}</div>

        {/* Tailles */}
        <div className="mt-6">
          <p className="text-sm mb-2">Size</p>
          <div className="flex flex-wrap gap-2">
            {product.variants.map(v => (
              <button
                key={v.id}
                onClick={()=> setSize(v.size)}
                disabled={!v.inStock}
                className={`px-3 py-2 rounded-xl border text-sm
                  ${size===v.size ? "bg-black text-white" : "bg-white"}
                  ${!v.inStock ? "opacity-40 cursor-not-allowed" : ""}`}
              >
                {v.size}
              </button>
            ))}
          </div>
          {!canAdd && size && <p className="text-xs text-red-600 mt-1">Out of stock</p>}
        </div>

        {/* CTA */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={onAdd}
            disabled={!canAdd}
            className="rounded-xl bg-black text-white px-6 py-3 disabled:opacity-50"
          >
            Add to cart
          </button>
          <a href="/pages/delivery" className="text-sm underline self-center">Delivery & Returns</a>
        </div>

        {/* Description */}
        <div className="mt-8 prose max-w-none">
          <p>{product.description}</p>
        </div>

        {/* Accordéons simples */}
        <details className="mt-6 border rounded-xl p-4">
          <summary className="cursor-pointer font-medium">Care & Fabric</summary>
          <div className="mt-2 text-sm text-gray-600">Laver à 30°C, ne pas sécher en machine.</div>
        </details>
        <details className="mt-3 border rounded-xl p-4">
          <summary className="cursor-pointer font-medium">Size Guide</summary>
          <div className="mt-2 text-sm text-gray-600">S = 36, M = 38, L = 40 (approx.).</div>
        </details>
      </div>
    </section>
  );
}
