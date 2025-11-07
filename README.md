# 🍣 Umizoi no Sushi Bā

> **Un restaurant japonais tropical – entre tradition et lagon.**  
> Développé en moins de 4 heures avec **Next.js**, **Tailwind CSS** et **MongoDB**.

---

## 🏝️ À propos du projet

**Umizoi no Sushi Bā** est un concept fictif de restaurant japonais inspiré des îles tropicales.  
L’idée : allier la fraîcheur du poisson local pêché le matin 🌊 à l’esthétique zen japonaise 🍱.

Ce projet a été conçu comme une **démonstration de rapidité et de cohérence front-end / back-end**,  
intégrant design, API, base de données et responsive design complet.

---

## ⚙️ Stack technique

| Outil / Technologie | Rôle |
|---------------------|------|
| **Next.js 14** | Framework React full-stack |
| **React** | Interface utilisateur réactive |
| **Tailwind CSS** | Design rapide et responsive |
| **TypeScript** | Sécurité des types et maintenabilité |
| **MongoDB + Mongoose** | Base de données des menus |
| **Vercel** | Hébergement et déploiement |
| **Lucide Icons** | Icônes vectorielles légères |
| **Noto Sans JP** | Typographie japonaise élégante |

---

## 🍱 Fonctionnalités principales

- **Page d’accueil immersive** avec image de fond et ambiance zen  
- **Menu dynamique** (Classiques, Tropicaux, Box) alimenté depuis une **base MongoDB**  
- **Descriptions détaillées** avec ingrédients, poissons et composition  
- **Affichage responsive mobile / tablette / desktop**  
- **Page de connexion stylisée**, avec gradient et effet de verre fumé  
- **Thème japonais tropical personnalisé** :  
  - Couleurs principales : bleu lagon `#025d69` & saumon doré `#fba986`  
  - Accents chauds : ambre / rouge japonais  
- **Navigation fluide** avec ancres et effet `scroll-smooth`  
- **Effets visuels** : overlay dégradé, hover animé, ombres douces  

---

## 🐟 Structure du projet

my-next-app/
├── app/
│ ├── api/
│ │ └── menu/route.ts → API Next.js (GET menu MongoDB)
│ ├── menu/page.tsx → Page du menu dynamique
│ ├── login/page.tsx → Page de connexion
│ ├── utils/arrow.tsx → Bouton “retour en haut”
│ ├── layout.tsx → Layout global (header + footer)
│ └── page.tsx → Page d’accueil (Hero section)
│
├── db.js → Connexion MongoDB
├── scripts/seed.js → Script d’initialisation du menu
├── public/image/ → Images du site
├── public/icons/ → Icônes décoratives SVG
└── README.md


---

## 🚀 Installation & lancement

### 1️⃣ Cloner le projet
---bash
git clone https://github.com/Zeiyar/Site-Vitrine-Sushi-Bar.git
cd umizoi-sushi-bar

2️⃣ Installer les dépendances
npm install

3️⃣ Configurer l’environnement

Créer un fichier .env.local à la racine :

MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/umizoi

4️⃣ (Optionnel) Initialiser la base de données
node scripts/seed.js

5️⃣ Lancer le serveur local
npm run dev


➡️ Puis ouvrir http://localhost:3000
