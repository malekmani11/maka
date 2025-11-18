import type { Metadata } from "next";
import LoginForm from "./loginForm";

export const metadata: Metadata = {
  title: "Se connecter – MAKA",
  description: "Connectez-vous pour suivre vos commandes et gérer votre compte.",
};

export default function LoginPage() {
  return (
    <main className="max-w-md mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-8">
        <div className="text-xl tracking-widest font-bold">MOVA</div>
      </div>

      <section className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur p-6 shadow-sm">
        <h1 className="text-2xl md:text-3xl font-semibold text-center">
          Se connecter
        </h1>
        <p className="mt-2 text-center text-gray-600">
          Choisir votre méthode de connexion
        </p>

        <LoginForm />
      </section>
    </main>
  );
}
