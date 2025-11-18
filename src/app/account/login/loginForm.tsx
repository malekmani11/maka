"use client";

import { useState } from "react";

const SHOP_LOGIN_URL =
  process.env.NEXT_PUBLIC_SHOP_LOGIN_URL ??
  "https://mova-activewear.eu/account/login"; // remplace si besoin

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const handleShopLogin = () => {
    window.location.href = SHOP_LOGIN_URL;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);

    const ok = /\S+@\S+\.\S+/.test(email);
    if (!ok) {
      setMsg("Merci d’entrer une adresse e-mail valide.");
      return;
    }

    try {
      setBusy(true);
      // TODO: remplace par ton vrai flux (API, magic link, etc.)
      await new Promise((r) => setTimeout(r, 800));
      setMsg(
        "Si un compte existe pour cet e-mail, vous recevrez un lien de connexion."
      );
    } catch (_) {
      setMsg("Une erreur est survenue. Merci de réessayer.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-6">
      <button
        onClick={handleShopLogin}
        className="w-full rounded-lg bg-[#5B2F31] px-4 py-3 text-white font-medium hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5B2F31]"
      >
        Se connecter avec shop
      </button>

      <div className="my-6 flex items-center gap-3 text-gray-400">
        <span className="h-px w-full bg-gray-200" />
        <span className="text-xs uppercase">ou</span>
        <span className="h-px w-full bg-gray-200" />
      </div>

      <form onSubmit={onSubmit} className="grid gap-3">
        <label className="text-sm font-medium" htmlFor="email">
          Adresse e-mail
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="votre@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-900"
          required
        />

        <button
          type="submit"
          disabled={busy}
          className="mt-2 w-full rounded-lg bg-gray-900 px-4 py-2.5 text-white font-medium hover:bg-black disabled:opacity-60"
        >
          {busy ? "Envoi..." : "Continuer"}
        </button>

        {msg && (
          <p className="mt-2 text-center text-sm text-gray-700">{msg}</p>
        )}
      </form>

      <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
        <a href="/account/reset" className="hover:underline">
          Mot de passe oublié ?
        </a>
        <a href="/account/register" className="hover:underline">
          Créer un compte
        </a>
      </div>
    </div>
  );
}
