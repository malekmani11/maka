"use client";

import { useState } from "react";

export default function NewsletterInline() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<null | "ok" | "ko">(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setDone(null);

    try {
      // TODO: branchement réel (Mailchimp / API maison)
      await new Promise((r) => setTimeout(r, 500));
      setDone("ok");
      setEmail("");
    } catch {
      setDone("ko");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="py-12 md:py-16 bg-[#f4f2f1]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
          Le mouvement commence ici.
        </h2>

        <form
          onSubmit={onSubmit}
          className="mx-auto w-full max-w-3xl flex items-center gap-2"
        >
          <input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 rounded-md bg-white px-5 py-3 text-gray-900 
                       placeholder:text-gray-500 border border-gray-200
                       focus:outline-none focus:ring-2 focus:ring-[#8F5B5E]/30"
          />

          <button
            type="submit"
            disabled={loading}
            aria-label="Envoyer"
            className="rounded-md px-4 py-3 bg-[#8F5B5E] text-white 
                       hover:opacity-90 disabled:opacity-60"
          >
            {/* flèche → */}
            <span className="inline-block text-lg">➜</span>
          </button>
        </form>

        {done === "ok" && (
          <p className="mt-3 text-sm text-emerald-700">
            Merci, votre inscription est bien prise en compte.
          </p>
        )}
        {done === "ko" && (
          <p className="mt-3 text-sm text-red-600">
            Oups, une erreur est survenue. Réessayez.
          </p>
        )}
      </div>
    </section>
  );
}
