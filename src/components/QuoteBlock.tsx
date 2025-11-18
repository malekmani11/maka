import Link from "next/link";

export default function QuoteBlock() {
  return (
    <section className="bg-[#f3f3f3]">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
        <p className="text-2xl md:text-[34px] leading-[1.35] text-[#222] font-light">
          « Des vêtements de sport conçus pour toutes les morphologies, qui allient maintien doux,
          confort absolu et style affirmé de la salle de sport à la vie quotidienne. »
        </p>
        <Link
          href="/pages/our-story"
          className="inline-block mt-8 text-sm md:text-base underline underline-offset-4"
        >
          DÉCOUVRIR LA MARQUE
        </Link>
      </div>
    </section>
  );
}
