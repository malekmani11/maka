// src/app/pages/our-story/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Commitments from "@/components/Commitments"; // <-- important

export const metadata: Metadata = {
  title: "Notre histoire – MAKA",
  description:
    "MOVA, c’est plus qu’un vêtement. C’est un mouvement. Découvrez l’histoire et les valeurs de la marque.",
};

export default function OurStoryPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14">
      {/* ---- Bloc 1 : image gauche / texte droite ---- */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* image */}
        <div className="relative w-full overflow-hidden rounded-2xl shadow-sm">
          <div className="relative aspect-[4/3] md:aspect-[5/4]">
            <Image
              src="/mock/p17.jpg"
              alt="L'équipe MOVA réunie – notre histoire"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* texte */}
        <div>
          <p className="uppercase tracking-[0.2em] text-sm text-gray-500 mb-4">
            Notre histoire
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-gray-900 mb-6">
            MOVA, c’est plus qu’un vêtement. C’est un mouvement.
          </h1>

          <div className="space-y-5 text-gray-700 text-lg leading-7">
            <p>
              Mova, c’est un nom qui évoque le mouvement dans toutes ses formes.
              Inspiré du mot anglais <em>“move”</em>, il incarne l’énergie, le
              rythme, la fluidité.
            </p>
            <p>
              Nous avons choisi ce nom car le mouvement, pour nous, va bien
              au-delà de l’activité physique : c’est un langage du corps, une
              harmonie de gestes qui exprime force, équilibre et liberté.
            </p>
            <p>
              Mais le mouvement, c’est aussi un élan collectif. Il symbolise une
              communauté qui avance dans la même direction, partageant des
              valeurs communes.
            </p>
          </div>
        </div>
      </section>

      {/* ---- Bloc 2 : texte gauche / image droite ---- */}
      <section className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* texte */}
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-gray-900 mb-6">
            Redéfinir le sport. Revaloriser les corps. Réunir les femmes.
          </h2>

          <div className="space-y-5 text-gray-700 text-lg leading-7">
            <p>
              Derrière Mova se cache un duo passionné, un couple de 25 et 29 ans,
              animé par le désir profond de concrétiser un rêve qu’ils portent
              depuis deux ans.
            </p>
            <p>
              Pour laisser toute la place à l’univers de la marque, leur identité
              restera discrète. On les appellera simplement AM2.
            </p>
            <p>
              Passionnés par la mode, le design et le détail, ils ont décidé de se
              lancer dans cette aventure avec une conviction forte : créer un
              projet où l’aspect humain est au centre de chaque choix, de chaque
              création, de chaque mouvement.
            </p>
            <p>
              Bienvenue chez Mova, là où le mouvement devient une manière de vivre.
            </p>
          </div>

          <Link
            href="/pages/community" // modifie la destination si besoin
            className="inline-flex mt-8 rounded-md bg-[#8F5B5E] px-6 py-3 text-white font-medium tracking-wide
                       hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8F5B5E]"
          >
            REJOIGNEZ-NOUS
          </Link>
        </div>

        {/* image */}
        <div className="relative w-full overflow-hidden rounded-2xl shadow-sm">
          <div className="relative aspect-[4/3] md:aspect-[5/4]">
            <Image
              src="/mock/pink.jpg" // assure-toi que l'image existe
              alt="Le duo à l'origine de MOVA"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ---- Nos engagements (ajouté sous les deux blocs) ---- */}
      <Commitments className="mt-16 md:mt-24" />
    </main>
  );
}
