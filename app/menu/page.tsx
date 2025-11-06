'use client'
import { useState,useEffect } from "react";

type MenuItem = {
  _id?: string;
  id?: number;
  category: "classic" | "tropical" | "box";
  name: string;
  price: number;
  description?: string;
  fish?: string;
  content?: string[];
  image?: string;
};

export default function Menu(){
    const [sushi,setSushi] = useState<{
      classics: MenuItem[];
      tropicals: MenuItem[];
      boxes: MenuItem[];}>
      ({ classics: [], tropicals: [], boxes: [] });;
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/menu")
            .then((res)=>res.json())
            .then((data:MenuItem[])=>{
              const grouped = {
                classics: data.filter(i => i.category === "classic"),
                tropicals: data.filter(i => i.category === "tropical"),
                boxes: data.filter(i => i.category === "box"),
              }
                setSushi(grouped)
                setLoading(false)
            })
            .catch(err=>{
            console.error("Erreur de chargement du menu :", err);
            setLoading(false);
        });
    }, []);

    if (loading) {
    return <p className="p-6 text-gray-600">Chargement des sushis...</p>;
  }

    return(
        <main className="p-6 bg-white min-h-screen">
            <h1 className="text-3xl font-bold mb-4">Les Meilleurs Sushis de toute l'île</h1>

            <nav className="flex justify-center gap-4 py-2 bg-transparent text-gray-500 text-sm sticky top-[60px] z-20">
                <a href="#box" className="hover:text-blue-600 transition-colors">Nos Box</a>
                <span>•</span>
                <a href="#tropical" className="hover:text-orange-600 transition-colors">Sushis Exotiques</a>
                <span>•</span>
                <a href="#classic" className="hover:text-gray-700 transition-colors">Classiques</a>
            </nav>

          <section id="box" className="mt-10">
            <h2 className="text-2xl font-bold mb-4 text-blue-700">🍱 Nos Box</h2>
            <MenuGrid data={sushi.boxes} />
          </section>

          <section id="tropical" className="mt-12">
            <h2 className="text-2xl font-bold mb-4 text-orange-600">🐠 Sushis Exotiques</h2>
            <MenuGrid data={sushi.tropicals} />
          </section>

          <section id="classic" className="mt-12">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">🍣 Les Indémodables</h2>
            <MenuGrid data={sushi.classics} />
          </section>
            
    </main>
    )
}

function MenuGrid({ data }: { data: any[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.map((el) => (
        <MenuCard key={el.id} item={el} />
      ))}
    </div>
  );
}

function MenuCard({ item }: { item: any }) {
  const [showText, setShowText] = useState(false);
  const toggle = () => setShowText(prev => !prev);

  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 bg-white cursor-pointer group"
      onClick={toggle}
    >
      {/* 🖼 Image */}
      <img
        src={item.image}
        alt={item.name}
        className={`w-full h-64 object-cover transition-transform duration-500 ${
          showText
            ? "scale-110 brightness-75"
            : "group-hover:scale-105 brightness-90 contrast-110"
        }`}
      />

      {/* 🧾 Overlay principal */}
      <div
        className={`
          absolute inset-0 flex flex-col justify-center items-center text-center p-4
          transition-all duration-500 ease-in-out
          bg-gradient-to-t from-black/80 via-black/60 to-transparent
          text-white
          ${showText ? "opacity-100" : "opacity-100 group-hover:opacity-100"}
        `}
      >
        {/* 🏷️ Titre centré (toujours visible) */}
        <h3
          className={`text-lg font-semibold drop-shadow-md transition-all duration-500 ${
            showText ? "translate-y-[-60px] text-amber-300" : "text-white"
          }`}
        >
          {item.name}
        </h3>

        {/* 🐟 Poisson visible sous le titre */}
        {item.fish && !showText && (
          <p className="text-xs text-gray-200 italic mt-1">🐟 {item.fish}</p>
        )}
      </div>

      {/* 🧾 Bloc d’infos détaillé (affiché au hover/clic) */}
      <div
        className={`
          absolute bottom-0 left-0 right-0 p-4 bg-black/70 backdrop-blur-sm
          transition-all duration-500 ease-in-out
          transform
          ${showText ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100"}
        `}
      >
        {item.fish && (
          <p className="text-sm text-gray-100 italic">🐟 {item.fish}</p>
        )}

        {item.content && item.content.length > 0 && (
          <ul className="list-disc list-inside text-xs text-gray-100 mt-2 space-y-0.5 text-left">
            {item.content.map((c: string, i: number) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        )}

        {item.description && (
          <p className="text-sm text-gray-100 mt-2">{item.description}</p>
        )}

        <p className="text-amber-400 font-semibold mt-3 text-right drop-shadow-md">
          {item.price} €
        </p>
      </div>
    </div>
  );
}
