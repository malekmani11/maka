"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"ok" | "error" | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      // TODO: branchement réelle (Mailchimp, Brevo, API maison…)
      // await fetch("/api/newsletter", { method: "POST", body: JSON.stringify({ email }) });

      await new Promise((r) => setTimeout(r, 600)); // démo
      setStatus("ok");
      setEmail("");
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="mt-7 flex w-full max-w-md gap-2"
        aria-label="Formulaire d'inscription à la newsletter"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre adresse e-mail"
          className="flex-1 rounded-md px-4 py-2.5 text-gray-900 placeholder:text-gray-500
                     focus:outline-none focus:ring-2 focus:ring-white/60"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-white text-gray-900 px-5 py-2.5 font-medium
                     hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white/60
                     disabled:opacity-60"
        >
          {loading ? "..." : "S’inscrire"}
        </button>
      </form>

      {status === "ok" && (
        <p className="mt-2 text-sm text-white/90">Merci, c’est noté ✅</p>
      )}
      {status === "error" && (
        <p className="mt-2 text-sm text-red-100">
          Oups, l’inscription a échoué. Réessayez.
        </p>
      )}
    </>
  );
}
