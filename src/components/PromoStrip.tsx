import clsx from "clsx";

type Size = "sm" | "md" | "lg";
type Variant = "full" | "card";

const HEIGHT: Record<Size, string> = {
  sm: "h-[clamp(120px,18svh,180px)]",
  md: "h-[clamp(160px,22svh,220px)]", // ← hauteur cohérente avec tes autres blocs
  lg: "h-[clamp(200px,28svh,260px)]",
};

type Props = {
  kicker?: string;     // petit texte au-dessus, ex: "Faites-vous plaisir, on s'occupe du reste."
  title?: string;      // ex: "LIVRAISON OFFERTE"
  subtitle?: string;   // ex: "DÈS 100€ D’ACHAT"
  height?: Size;       // "sm" | "md" | "lg"
  variant?: Variant;   // "full" (full-bleed) | "card" (dans un cadre)
};

export default function ShippingBanner({
  kicker = "FAITES-VOUS PLAISIR, ON S’OCCUPE DU RESTE.",
  title = "LIVRAISON OFFERTE",
  subtitle = "DÈS 100€ D’ACHAT",
  height = "md",
  variant = "full",
}: Props) {
  const content = (
    <div
      className={clsx(
        "relative flex items-center justify-center text-center text-white",
        HEIGHT[height]
      )}
      style={{ backgroundColor: "#8F5B5E" }} // même teinte que tes sections bordeaux
    >
      <div className="px-4">
        {kicker && (
          <p className="text-[10px] md:text-xs tracking-[.28em] uppercase opacity-90 mb-2">
            {kicker}
          </p>
        )}

        <h2 className="text-2xl md:text-4xl font-light leading-tight">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-2 text-lg md:text-2xl font-medium">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );

  if (variant === "full") {
    // Bande plein écran (bord à bord)
    return (
      <section className="w-full">
        {content}
      </section>
    );
  }

  // Variante "card" (comme tes autres blocs avec arrondi/bordure)
  return (
    <section className="py-6">
      <div className="max-w-6xl mx-auto px-4">
        <div className="rounded-2xl border overflow-hidden">
          {content}
        </div>
      </div>
    </section>
  );
}
