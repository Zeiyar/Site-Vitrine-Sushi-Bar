export async function getMenu() {
  const classics = [
    {
      id: 1,
      name: "California Rolls Saumon Avocat",
      fish: "Saumon",
      price: 10,
      content: ["Saumon", "Avocat", "Riz vinaigré", "Feuille de nori", "Graines de sésame"],
      description: "Un grand classique : saumon fondant, avocat crémeux et riz vinaigré parfaitement roulé.",
      image: "/image/saumonavocat.jpg"
    },
    {
      id: 2,
      name: "Sashimi Thon Rouge",
      fish: "Thon Rouge",
      price: 8,
      content: ["Thon rouge cru", "Sauce soja", "Gingembre mariné", "Wasabi"],
      description: "Tranches fines de thon rouge, pêché du matin, servies fraîches avec un filet de soja.",
      image: "/image/Sushi-thon.jpg"
    },
    {
      id: 3,
      name: "Nigiri Crevette",
      fish: "Crevette",
      price: 7,
      content: ["Crevette cuite", "Riz vinaigré", "Wasabi"],
      description: "Crevette tendre sur lit de riz légèrement sucré, parfait pour les amateurs de douceur marine.",
      image: "/image/Nigiri-Crevette-3908570553.jpg"
    },
    {
      id: 4,
      name: "Makis Concombre",
      fish: "Aucun (végétarien)",
      price: 6,
      content: ["Concombre frais", "Riz vinaigré", "Feuille de nori"],
      description: "Léger et croquant, un rouleau végétarien qui rafraîchit le palais entre deux bouchées de poisson.",
      image: "/image/makis_pepino_spain_fr-4150952641.jpg"
    },
    {
      id: 5,
      name: "Sushi Mix Classique",
      fish: "Thon, Saumon, Crevette",
      price: 25,
      content: ["Thon rouge", "Saumon", "Crevette", "Riz", "Nori", "Sauce soja"],
      description: "Assortiment de 10 pièces mêlant thon, saumon et crevette pour une expérience équilibrée.",
      image: "/image/debaseBox.jpg"
    },
  ];

  const tropicals = [
    {
      id: 6,
      name: "Makis au Thon Albacore",
      fish: "Thon Albacore (Yellowfin Tuna)",
      price: 12,
      content: ["Thon albacore", "Avocat", "Gingembre", "Riz vinaigré", "Feuille de nori"],
      description: "Thon albacore des eaux chaudes, roulé avec avocat et gingembre, goût doux et iodé.",
      image: "/image/makialbatard.jpg"
    },
    {
      id: 7,
      name: "Sashimi de Vivaneau Rouge",
      fish: "Vivaneau Rouge (Red Snapper)",
      price: 10,
      content: ["Vivaneau rouge cru", "Sauce soja", "Citron vert", "Wasabi"],
      description: "Chair fine et légèrement sucrée, un poisson tropical d’exception servi cru et glacé.",
      image: "/image/sashimivivaneau.jpg"
    },
    {
      id: 8,
      name: "California Rolls au Mahi-Mahi",
      fish: "Mahi-Mahi (Coryphène)",
      price: 14,
      content: ["Mahi-Mahi grillé", "Citron vert", "Sésame torréfié", "Avocat", "Riz vinaigré"],
      description: "Rouleaux tropicaux au Mahi-Mahi grillé, relevés d’une pointe de citron vert et sésame torréfié.",
      image: "/image/mahisushi.jpg"
    },
    {
      id: 9,
      name: "Nigiri de Carangue Bleue",
      fish: "Carangue Bleue (Bluefin Trevally)",
      price: 9,
      content: ["Carangue bleue", "Riz vinaigré", "Wasabi"],
      description: "Poisson au goût ferme et frais, parfait avec un peu de wasabi et une larme de sauce soja.",
      image: "/image/NEKO-NIGIRI-WAGYU.jpg"
    },
    {
      id: 10,
      name: "Rolls Soleil",
      fish: "Thazard Noir (Wahoo)",
      price: 13,
      content: ["Wahoo mariné", "Mangue", "Lait de coco", "Riz vinaigré", "Nori"],
      description: "Wahoo mariné à la mangue et lait de coco, une bouchée sucrée-salée aux accents polynésiens.",
      image: "/image/thazardnoir.jpg"
    },
    {
      id: 11,
      name: "Tartare Bora Bora",
      fish: "Mahi-Mahi",
      price: 15,
      content: ["Mahi-Mahi cru", "Citron vert", "Gingembre", "Graines de sésame", "Ciboule"],
      description: "Tartare frais et citronné, relevé au gingembre et graines de sésame torréfiées, servi bien frais.",
      image: "/image/tartareborabora.png"
    },
  ];

  const boxes = [
    {
      id: 12,
      name: "Box Classique",
      fish: "Saumon, Crevette",
      content: ["California Saumon Avocat", "Nigiri Crevette", "Makis Concombre"],
      price: 20,
      description: "Une sélection parfaite pour découvrir les saveurs japonaises traditionnelles.",
      image: "/image/box-patisserie+sushi.jpg"
    },
    {
      id: 13,
      name: "Box Tropicale",
      fish: "Mahi-Mahi, Vivaneau, Carangue",
      content: ["Mahi-Mahi Roll", "Vivaneau Sashimi", "Carangue Nigiri"],
      price: 60,
      description: "Des poissons exotiques aux saveurs marines intenses et fraîches, un vent chaud venu du lagon.",
      image: "/image/boxtropical.png"
    },
    {
      id: 14,
      name: "Box Océan Mix",
      fish: "Thon Albacore, Saumon, Vivaneau Rouge, Mahi-Mahi",
      content: ["Thon Albacore", "Saumon", "Vivaneau Rouge", "Mahi-Mahi"],
      price: 50,
      description: "Un assortiment terre-mer tropical mêlant douceur du saumon et vivacité des poissons de lagon.",
      image: "/image/boxAssortiment.png"
    },
    {
      id: 15,
      name: "Box du Pêcheur",
      fish: "Selon la pêche du jour",
      content: ["Sélection du jour selon la pêche locale"],
      price: 70,
      description: "Chaque jour, une composition unique selon ta pêche — ultra-frais, imprévisible et généreux.",
      image: "/image/grosmangeur.png"
    },
  ];

  return { classics, tropicals, boxes };
}
