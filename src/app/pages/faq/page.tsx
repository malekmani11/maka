// src/app/pages/faq/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import FaqList from "./FaqList"; // <- composant client (use client à l'intérieur)

export const metadata: Metadata = {
  title: "FAQ – MAKA",
  description:
    "Questions fréquentes : expédition, retours, tailles et assistance. Contactez notre équipe support.",
};

const FAQS = [
  {
    q: "Combien de temps faut-il pour traiter une commande ?",
    a: "Chez MAKA, chaque commande est préparée avec soin. Le délai de traitement est généralement de 1 à 3 jours ouvrés avant l’expédition. Une fois expédiée, vous recevez un e-mail de confirmation avec un numéro de suivi.",
  },
  {
    q: "Quel est le délai d’expédition de ma commande ?",
    a: "Les délais de livraison varient selon le transporteur et la destination. En moyenne, compter 2 à 5 jours ouvrés après l’expédition en France/UE.",
  },
  {
    q: "Quelle est votre politique de retour ?",
    a: "Vous disposez de 14 jours après réception pour retourner un article non porté, non lavé et avec étiquettes. Remboursement sous 5 à 7 jours ouvrés après réception.",
  },
  {
    q: "Comment choisir la bonne taille ?",
    a: "Consultez notre guide des tailles disponible sur chaque fiche produit. En cas d’hésitation entre deux tailles, choisissez la taille supérieure pour plus de confort.",
  },
  {
    q: "Quelles sont les options de taille ?",
    a: "Selon les modèles, les tailles s’étendent du XS au XXL. Les disponibilités peuvent varier suivant les coloris.",
  },
];

export default function FaqPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14">
      {/* En-tête */}
      <h1 className="text-4xl md:text-5xl font-serif tracking-tight text-gray-900 text-center mb-2">
        FAQ
      </h1>
      <p className="text-center text-gray-700 max-w-3xl mx-auto">
        Vous avez une question ou un commentaire ? Ne soyez pas timide : prenez
        contact avec nous et dites-nous bonjour !
      </p>
      <p className="text-center text-gray-600 mt-2">
        Heures d&apos;ouverture du service d&apos;assistance :{" "}
        <strong>du lundi au vendredi, de 7 h à 15 h</strong>
      </p>

      {/* Grille principale : image à gauche / FAQ à droite */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Colonne gauche = carte contact uniquement */}
        <aside className="lg:col-span-4">
          <div className="overflow-hidden rounded-xl">
            <div className="relative h-72 md:h-96">
              <Image
                src="/mock/pink.jpg"
                alt="Une autre question ? Contactez notre équipe."
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/25" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <h3 className="text-2xl font-semibold mb-3">
                  Une autre question ?
                </h3>
                <p className="text-sm opacity-95 mb-4">
                  Envoyez un e-mail à notre équipe — nous répondons dès que
                  possible.
                </p>
                <Link
                  href="mailto:hello@maka-activewear.com"
                  className="inline-flex w-max rounded-md bg-white/95 text-gray-900 px-5 py-2.5 font-medium hover:bg-white"
                >
                  ÉCRIVEZ-NOUS
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Colonne droite = liste FAQ */}
        <section className="lg:col-span-8">
          <FaqList items={FAQS} />
        </section>
      </div>
    </main>
  );
}
