// ✅ Charge les variables d'environnement (.env.local)
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

// ✅ Imports internes
import { connectDB } from "../db.js";
import { MenuItem } from "../models/MenuItem.js";
import { getMenu } from "../fakeMenu.js";

async function seedDatabase() {
  try {
    // 🧠 Connexion à la base MongoDB
    await connectDB();

    // 📦 Récupération des données du menu
    const { classics, tropicals, boxes } = await getMenu();

    // 🔄 On ajoute une catégorie automatiquement à chaque plat
    const formatted = [
      ...classics.map((item) => ({ ...item, category: "classic" })),
      ...tropicals.map((item) => ({ ...item, category: "tropical" })),
      ...boxes.map((item) => ({ ...item, category: "box" })),
    ];

    // 🧹 Nettoyage de la collection avant insertion
    await MenuItem.deleteMany({});
    console.log("🧽 Anciennes données supprimées.");

    // 💾 Insertion des nouvelles données
    await MenuItem.insertMany(formatted);
    console.log(`✅ ${formatted.length} éléments insérés dans la base MongoDB !`);
  } catch (err) {
    console.error("❌ Erreur lors du seed :", err);
  } finally {
    // 🚪 Fermeture propre du processus Node
    process.exit();
  }
}

seedDatabase();