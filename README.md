# Secret Santa — Édition Flash McQueen #95 (Branche `flash-mcqueen`)

> **Version « Route 66 & Stand Pit-Stop #95 ».** Cette branche revisite le Secret Santa (Pass & Play) dans l'univers ensoleillé et survitaminé des **courses automobiles Route 66 / Radiator Springs**, inspiré de Flash McQueen #95.

---

## Présentation & Variantes du dépôt

Ce projet est une *Single Page Application* (SPA) **Pass & Play** : un seul appareil que l'on se passe de main en main pour organiser un tirage au sort Secret Santa sans compte, sans e-mail et sans spoiler.

| Branche | Thème / Direction Artistique | Révélation |
| :--- | :--- | :--- |
| **`pull-moche`** *(défaut)* | Kitsch assumé « Pull Moche de Noël » (tricot Fair Isle & guirlandes) | Enveloppe & guirlande lumineuse |
| **`Base`** | Version socle festive & hivernale sobre | Enveloppe 3D classique |
| **`casino-clandestin`** | Salon Privé Monte Carlo — Casino Clandestin du Pôle Nord | Carte à jouer 3D & feuille d'or |
| **`brainrot`** | Parodie *Italian Brainrot Edition* | Enveloppe & équipage Brainrot |
| **`flash-mcqueen`** *(cette branche)* | Édition Flash McQueen #95 — Route 66 & Radiator Springs | Stand Pit-Stop #95 & feux de départ |

---

## Direction Artistique (`flash-mcqueen`)

- **Concept visuel** : Une ambiance **racing claire et rétro-américaine** façon Route 66 et écurie *Rust-eze #95*, avec drapeaux à damier, éclairs, trophées et mise en scène de stand de course (*Pit-Stop*).
- **Palette de couleurs** *(tokens Tailwind CSS v4 dans `src/index.css`)* :
  - **Crème Route 66** (`#fbf7ef` / `#f2e5cf`) et blanc surface pour un rendu lumineux de plein jour.
  - **Rouge McQueen** (`#d91e18` / `#94110d`) pour la carrosserie et les actions principales.
  - **Jaune éclair** (`#ffc800`) pour les éclairs, numéros #95 et highlights.
  - **Asphalte** (`#1b1e26`) pour les contrastes typographiques et les damiers, complété par le **vert stand** (`#16803c`) pour le feu vert de départ.
- **Typographie** :
  - **Titres (`--font-display`)** : *Racing Sans One* — dynamique, inclinée et sportive.
  - **Corps (`--font-sans`)** : *DM Sans* — nette et confortable à lire sur mobile.
- **Détails signature** :
  - **Frise à damier (`bg-checkered-band`)** et décors vectoriels Éclair #95 & Trophée.
  - **Révélation Stand Pit-Stop #95 (`EnvelopeReveal.jsx`)** : séquence de feux de départ (`light-1` → `light-2` → `go`), portes coulissantes du stand, punchlines racing et éclairs animés par GSAP.

---

## Fonctionnalités

1. **Accueil (`Landing`)**
   - Identité Route 66 claire avec badge Flash McQueen #95 et animations d'entrée (Motion + GSAP).
   - Bouton d'action principal menant à la saisie des participants.

2. **Saisie des participants (`Participants`)**
   - Ajout de pilotes via le bouton dédié ou la touche `Entrée`.
   - Validations : refus des champs vides (ou espaces) et des doublons (insensible à la casse après `trim`).
   - Minimum **3 participants** requis pour lancer le tirage.
   - Liste dynamique avec animations d'entrée et de sortie.

3. **Tirage & Révélation anti-spoiler (`DrawReveal` & `EnvelopeReveal`)**
   - **Dérangement strict** (`giver !== receiver`) : impossible de se tirer soi-même.
   - **Parcours Pass & Play Pit-Stop #95** : chaque pilote valide son identité, lance les feux de départ du stand, découvre sa cible puis referme le stand avant de passer l'appareil au suivant.
   - **Vue Organisateur protégée (`OrganizerModal`)** : accès au récapitulatif complet derrière une modale de confirmation anti-spoiler.
   - **Persistance locale** : la session est sauvegardée dans `localStorage`.

---

## Stack technique

- **Framework** : React 19 + Vite
- **Styling** : Tailwind CSS v4 (design tokens centralisés dans `src/index.css`)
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
├── components/      # Landing, Participants, DrawReveal, EnvelopeReveal (Pit-Stop #95), Header, OrganizerModal
├── logic/           # draw.js, participants.js, storage.js
├── App.jsx
├── index.css        # Configuration Tailwind CSS v4 & tokens Flash McQueen
└── main.jsx
```
