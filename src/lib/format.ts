// src/lib/format.ts
export const formatPrice = (n: number, currency = "EUR", locale = "fr-FR") =>
  new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);

// Style boutique: €45,00 (symbole avant, virgule)
export const formatEuroBefore = (n: number) =>
  `€${n.toFixed(2).replace(".", ",")}`;
