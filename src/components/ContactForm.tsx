"use client";

import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<null | "ok" | "ko">(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  function onChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setDone(null);

    try {
      // TODO: branche ton envoi réel (Formspree / API / Nodemailer)
      await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
      setDone("ok");
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch {
      setDone("ko");
    } finally {
      setLoading(false);
    }
  }

  const inputCls =
    "w-full rounded-md bg-white px-5 py-3 text-gray-900 " +
    "placeholder:text-gray-500 border border-gray-200 " +
    "focus:outline-none focus:ring-2 focus:ring-[#8F5B5E]/30";

  return (
    <section className="py-12 md:py-16 bg-[#f4f2f1]">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl text-gray-900 text-center mb-10">
          Écrivez-nous un message
        </h2>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="name"
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={onChange}
              className={inputCls}
              required
            />
            <input
              name="phone"
              type="tel"
              placeholder="Phone"
              value={form.phone}
              onChange={onChange}
              className={inputCls}
            />
          </div>

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={onChange}
            className={inputCls}
            required
          />

          <textarea
            name="message"
            placeholder="Your message"
            rows={7}
            value={form.message}
            onChange={onChange}
            className={inputCls}
            required
          />

          <div className="text-center pt-2">
            <button
              type="submit"
              disabled={loading}
              className="mx-auto inline-flex rounded-md bg-[#8F5B5E] px-8 py-3
                         text-white font-medium tracking-wide
                         hover:opacity-90 disabled:opacity-60"
            >
              {loading ? "ENVOI..." : "ENVOYER"}
            </button>
          </div>

          {done === "ok" && (
            <p className="text-center text-emerald-700">
              Merci, votre message a été envoyé ✅
            </p>
          )}
          {done === "ko" && (
            <p className="text-center text-red-600">
              Une erreur s’est produite. Réessayez.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
