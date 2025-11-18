import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="w-full overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image à gauche */}
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]">
          <Image
            src="/mock/p20.jpg"   // ← place le fichier ici : public/mock/p20.jpg
            alt="Newsletter MOVA"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Texte à droite */}
        <div className="bg-[#8f5b5e] text-white">
          <div className="mx-auto max-w-xl px-6 py-12 md:py-16 lg:py-20">
            <p className="uppercase tracking-[.3em] text-sm opacity-80">
              Newsletter
            </p>

            <h1 className="font-serif text-4xl md:text-5xl leading-tight mt-3 mb-6">
              Rejoignez le mouvement
            </h1>

            <p className="opacity-95 mb-6">
              Inscrivez-vous à la newsletter MOVA et soyez les premiers à :
            </p>

            <ul className="space-y-3 list-disc pl-5">
              <li>Découvrir nos nouvelles collections en avant-première</li>
              <li>Être invité·e·s à nos événements exclusifs</li>
              <li>
                Explorer notre univers à travers le blog : inspirations, conseils
                bien-être et coulisses de la marque
              </li>
            </ul>

            <p className="mt-6 opacity-90">
              Un email de temps en temps, juste ce qu’il faut pour rester
              connecté·e à l’essentiel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
