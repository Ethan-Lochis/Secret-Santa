# Secret Santa — Version de Base (Branche `Base`)

> **Version socle du projet.** Cette branche contient la version la plus épurée et basique du site **Secret Santa (Pass & Play)**, servant de référence fonctionnelle et visuelle avant les déclinaisons thématiques des autres branches.

---

## Présentation & Variantes du dépôt

Ce projet est une *Single Page Application* (SPA) **Pass & Play** : un seul appareil que l'on se passe de main en main pour organiser un tirage au sort Secret Santa sans compte, sans e-mail et sans spoiler.

| Branche | Thème / Direction Artistique | Révélation |
| :--- | :--- | :--- |
| **`pull-moche`** *(défaut)* | Kitsch assumé « Pull Moche de Noël » (tricot Fair Isle & guirlandes) | Enveloppe & guirlande lumineuse |
| **`Base`** *(cette branche)* | Version socle festive & hivernale sobre | Enveloppe 3D classique |
| **`casino-clandestin`** | Salon Privé Monte Carlo — Casino Clandestin du Pôle Nord | Carte à jouer 3D & feuille d'or |
| **`brainrot`** | Parodie *Italian Brainrot Edition* | Enveloppe & équipage Brainrot |
| **`flash-mcqueen`** | Édition Flash McQueen #95 — Route 66 & Radiator Springs | Stand Pit-Stop #95 & feux de départ |

---

## Direction Artistique (`Base`)

- **Concept visuel** : Une identité festive et hivernale **sobre, éditoriale et intemporelle**, pensée comme un carton d'invitation d'hiver chaleureux et accessible.
- **Palette de couleurs** *(tokens Tailwind CSS v4 dans `src/index.css`)* :
  - **Crème hivernal** (`#f7f2e8` / `#efe6d5`) et blanc surface pour un rendu doux et lumineux.
  - **Vert sapin** (`#173d34` / `#1e5240`) pour l'encre et les éléments structurants.
  - **Rouge canneberge** (`#b8292f`) pour les appels à l'action et les accents de fête.
  - **Or doux** (`#e5b64b`) et **sable** (`#d9cdbb`) pour les badges et flocons subtils.
- **Typographie** :
  - **Titres (`--font-display`)** : *Fraunces* — serif éditorial expressif (axes *SOFT* & *WONK*) qui donne du caractère sans surcharge.
  - **Corps (`--font-sans`)** : *DM Sans* — moderne, lisible et adaptée aux petits écrans.
- **Détails signature** :
  - Arrière-plan hivernal discret avec flocons subtils.
  - **Révélation par enveloppe 3D (`EnvelopeReveal.jsx`)** épurée, pilotée par Motion et GSAP.

---

## Fonctionnalités

1. **Accueil (`Landing`)**
   - Présentation claire du concept Pass & Play avec animations d'entrée (Motion + GSAP).
   - Bouton d'action principal menant à la saisie des participants.

2. **Saisie des participants (`Participants`)**
   - Ajout de prénoms via le bouton dédié ou la touche `Entrée`.
   - Validations : refus des champs vides (ou uniquement composés d'espaces) et des doublons (insensible à la casse après `trim`).
   - Minimum **3 participants** requis pour lancer le tirage.
   - Liste dynamique avec animations d'entrée et de sortie.

3. **Tirage & Révélation anti-spoiler (`DrawReveal` & `EnvelopeReveal`)**
   - **Dérangement strict** (`giver !== receiver`) : personne ne peut se tirer soi-même.
   - **Parcours Pass & Play** : chaque participant clique sur son nom, ouvre son enveloppe animée, puis referme son tour avant de passer l'appareil au suivant.
   - **Vue Organisateur protégée (`OrganizerModal`)** : récapitulatif complet derrière une modale de confirmation anti-spoiler.
   - **Persistance locale** : sauvegarde automatique dans `localStorage`.

---

## Stack technique

- **Framework** : React 19 + Vite
- **Styling** : Tailwind CSS v4 (design tokens centralisés dans `src/index.css`, support light/dark)
- **Animations** : Motion (`motion/react`) & GSAP
- **Linting** : Oxlint

---

## Installation & Démarrage

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Construire pour la production
npm run build

# Vérifier le lint
npm run lint
```

---

## Structure du projet

```text
src/
├── assets/          # Illustrations et icônes SVG locales
├── components/      # Landing, Participants, DrawReveal, EnvelopeReveal, Header, OrganizerModal
├── logic/           # draw.js, participants.js, storage.js
├── App.jsx
├── index.css        # Configuration Tailwind CSS v4 & tokens
└── main.jsx
```
