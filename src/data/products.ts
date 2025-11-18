// src/data/products.ts

export type Variant = { id: string; size: "XS" | "S" | "M" | "L"; inStock: boolean };
export type Color = { name: string; hex: string };

export type Product = {
  handle: string;
  title: string;
  price: number;
  images: string[];
  tags: string[];          // ex: ["bra"], ["leggings"], ["jackets"], ["accessories"], ["top"]
  description: string;
  variants: Variant[];
  colors?: Color[];        // ← ajout pour les pastilles couleurs
  badge?: "New" | "Best seller";
};

export const PRODUCTS: Product[] = [
  {
    handle: "makena-bra",
    title: "MAKENA – Cross-back Bra",
    price: 35,
    images: ["/mock/p1.jpg", "/mock/p2.jpg"],
    tags: ["bra"],
    description: "Soutien medium, dos croisé, tissu respirant et doux.",
    variants: [
      { id: "makena-xs", size: "XS", inStock: false },
      { id: "makena-s", size: "S", inStock: true },
      { id: "makena-m", size: "M", inStock: true },
      { id: "makena-l", size: "L", inStock: true },
    ],
    colors: [
      { name: "Cacao", hex: "#6a4a3c" },
      { name: "Sauge", hex: "#4a6b4b" },
    ],
    badge: "Best seller",
  },
  {
    handle: "alya-leggings",
    title: "ALYA – Shaping Leggings",
    price: 49,
    images: ["/mock/p2.jpg", "/mock/p1.jpg"],
    tags: ["leggings"],
    description: "Galbant, squat-proof, taille haute confortable.",
    variants: [
      { id: "alya-xs", size: "XS", inStock: true },
      { id: "alya-s", size: "S", inStock: true },
      { id: "alya-m", size: "M", inStock: true },
      { id: "alya-l", size: "L", inStock: false },
    ],
    colors: [
      { name: "Noir", hex: "#000000" },
      { name: "Rose", hex: "#b77b7b" },
    ],
  },
  {
    handle: "mova-top-teal",
    title: "MOVA – Top Teal",
    price: 39,
    images: ["/mock/p3.jpg"],
    tags: ["top"],
    description: "Coupe régulière, séchage rapide.",
    variants: [
      { id: "top-s", size: "S", inStock: true },
      { id: "top-m", size: "M", inStock: true },
      { id: "top-l", size: "L", inStock: true },
      { id: "top-xs", size: "XS", inStock: false },
    ],
    colors: [
      { name: "Teal", hex: "#1aa3a3" },
      { name: "Ivoire", hex: "#f7f6f2" },
    ],
    badge: "New",
  },

  // ── tes 2 nouveaux produits ────────────────────────────────────────────────

  // ── pour les nouvelles collections (jackets, accessories) ─────────────────
  {
    handle: "luna-jacket",
    title: "LUNA – Veste de sport zippée",
    price: 55,
    images: ["/mock/p4.jpg"],
    tags: ["jackets"],
    description: "Veste légère, respirante, coupe-vent.",
    variants: [
      { id: "luna-s", size: "S", inStock: true },
      { id: "luna-m", size: "M", inStock: true },
      { id: "luna-l", size: "L", inStock: true },
      { id: "luna-xs", size: "XS", inStock: false },
    ],
    colors: [
      { name: "Noir", hex: "#000000" },
      { name: "Ivoire", hex: "#f7f6f2" },
    ],
  },
  {
    handle: "mika-bag",
    title: "MIKA – Sac de sport",
    price: 29,
    images: ["/mock/p5.jpg"],
    tags: ["accessories"],
    description: "Sac compact, multi-poches, idéal salle & week-end.",
    variants: [
      { id: "mika-s", size: "S", inStock: true },
      { id: "mika-m", size: "M", inStock: true },
      { id: "mika-l", size: "L", inStock: true },
      { id: "mika-xs", size: "XS", inStock: false },
    ],
    colors: [
      { name: "Noir", hex: "#000000" },
      { name: "Rose", hex: "#b77b7b" },
    ],
    
  },
  
];
