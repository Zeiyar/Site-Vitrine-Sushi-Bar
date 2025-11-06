'use client';
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    if (res.ok) router.push("/dashboard");
  };

  return (
    <div className="relative min-h-screen flex justify-center items-center bg-gradient-to-b from-zinc-950 via-zinc-900 to-amber-950 overflow-hidden text-white">
      
      {/* 🌊 Décor de fond (vague japonaise discrète) */}
      <img
        src="/image/japanese-wave-pattern.png"
        alt="Fond japonais"
        className="absolute inset-0 w-full h-full object-cover opacity-10"
      />

      {/* 🔳 Carte du formulaire */}
      <div className="relative z-10 w-[90%] max-w-md bg-zinc-950/70 backdrop-blur-md p-8 rounded-2xl border border-amber-600/30 shadow-[0_0_25px_rgba(255,200,100,0.15)]">
        <h1 className="text-3xl font-serif text-center text-amber-400 drop-shadow-md">
          Connexion
        </h1>

        <p className="text-center text-gray-400 text-sm mt-2 mb-8">
          Accédez à votre espace client pour profiter de nos avantages
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col">
            <label className="text-sm text-gray-300 mb-1">Nom</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jean Monet"
              className="px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-amber-500/70 text-white placeholder-gray-500 transition-all"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@gmail.com"
              className="px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-amber-500/70 text-white placeholder-gray-500 transition-all"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-300 mb-1">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-amber-500/70 text-white placeholder-gray-500 transition-all"
            />
          </div>

          <button
            type="submit"
            className="mt-4 bg-gradient-to-r from-amber-500 via-red-700 to-amber-600 text-white font-semibold py-2 rounded-lg hover:scale-105 hover:shadow-[0_0_15px_rgba(255,190,100,0.4)] transition-all"
          >
            Se connecter
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Pas encore de compte ?{" "}
          <a href="/register" className="text-amber-400 hover:underline">
            Créez-en un
          </a>
        </p>
      </div>

      {/* ✨ Lueur décorative subtile en bas */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-amber-900/40 to-transparent blur-3xl"></div>
    </div>
  );
}
