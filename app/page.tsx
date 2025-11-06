'use client'
import Link from "next/link";
/*import { useState } from "react";*/

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-cyan-50 via-emerald-100 to-white text-gray-800 pt-24">
      <section className="relative flex flex-col items-center justify-center text-center h-[90vh] sm:h-[80vh] overflow-hidden">
      {/* 🖼 Image de fond */}
      <img
        src="/image/beaux-cerisiers-roses-mont-fuji-arriere-plan-fond-ecran-paysage-anime-japonais_685067-3835-1487757858.jpg"
        alt="Paysage japonais cerisier et Mont Fuji"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      />

      {/* 🎨 Overlay (légère couche de fondu pour lisibilité du texte) */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* 📝 Contenu texte au-dessus */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4">
        <h1 className="text-5xl sm:text-6xl font-serif text-white drop-shadow-lg">
          Umizoi no Sushi Bā
        </h1>

        <p className="mt-4 text-lg sm:text-xl text-gray-100 max-w-2xl drop-shadow-md">
          Découvrez la fusion du Japon et du Pacifique : sushis frais, poissons tropicaux, ambiance zen au bord du lagon.
        </p>

        <Link
          href="/menu"
          className="mt-8 bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold py-2 px-6 rounded-full shadow-md transition"
        >
          Explorer le Menu
        </Link>
      </div>
    </section>

      <section
        id="about"
        className="mt-24 px-8 sm:px-16 lg:px-32 py-16 bg-white/70 backdrop-blur-sm rounded-3xl shadow-inner"
      >
        <h2 className="text-3xl font-semibold text-cyan-900 mb-4 text-center">
          À propos de nous
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed text-center max-w-3xl mx-auto">
          Chez <span className="font-semibold text-cyan-800">Umizoi no Sushi Bā</span>,
          chaque poisson est pêché à la main dans les eaux tropicales avant d’être préparé avec la rigueur japonaise.  
          Notre équipe mêle tradition nippone et fraîcheur du Pacifique pour offrir une expérience gustative unique.
        </p>
      </section>

      {/* Décor visuel */}
      <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20"></div>
    </main>
  );
}
