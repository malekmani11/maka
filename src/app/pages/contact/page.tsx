import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact – MAKA",
  description: "Rejoignez le mouvement & contactez notre équipe.",
};

// (facultatif) petite action serveur neutre pour le bouton du formulaire
// -> Ne pas convertir en onSubmit côté client.
export async function sendMessage(formData: FormData) {
  "use server";
  // Ici tu pourrais envoyer un email, enregistrer en DB, etc.
  // Pour l'instant on ne fait rien.
}

export default function ContactPage() {
  return (
    <main >


      {/* ---- SECTION 2 : Formulaire de contact (ajoutée sous la première) ---- */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <h3 className="text-3xl md:text-4xl font-serif text-center mb-10">
          Écrivez-nous un message
        </h3>

        <form
          action={sendMessage} /* <-- PAS de onSubmit côté client */
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="w-full rounded-md border border-gray-300 bg-white/90 px-4 py-3 outline-none focus:border-gray-500"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              className="w-full rounded-md border border-gray-300 bg-white/90 px-4 py-3 outline-none focus:border-gray-500"
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full rounded-md border border-gray-300 bg-white/90 px-4 py-3 outline-none focus:border-gray-500"
            required
          />

          <textarea
            name="message"
            rows={7}
            placeholder="Your message"
            className="w-full rounded-md border border-gray-300 bg-white/90 px-4 py-3 outline-none focus:border-gray-500"
            required
          />

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              className="rounded-md bg-[#8F5B5E] px-8 py-3 text-white tracking-wide hover:opacity-90 transition"
            >
              ENVOYER
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
