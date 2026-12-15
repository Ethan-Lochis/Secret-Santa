# Secret Santa — Casino Clandestin du Pôle Nord (Branche `casino-clandestin`)

> **Version « Salon Privé · Monte Carlo ».** Cette branche transpose le Secret Santa (Pass & Play) dans l'atmosphère feutrée d'un **Cercle Privé de Décembre**, entre tapis de jeu en feutrine verte, velours bordeaux et laiton brossé.


**Aperçu en ligne :** [secret-santa-casino.vercel.app](https://secret-santa-casino.vercel.app)

---

## Présentation & Variantes du dépôt

Ce projet est une *Single Page Application* (SPA) **Pass & Play** : un seul appareil que l'on se passe de main en main pour organiser un tirage au sort Secret Santa sans compte, sans e-mail et sans spoiler.

| Branche | Thème / Direction Artistique | Révélation |
| :--- | :--- | :--- |
| **`pull-moche`** *(défaut)* | Kitsch assumé « Pull Moche de Noël » (tricot Fair Isle & guirlandes) | Enveloppe & guirlande lumineuse |
| **`Base`** | Version socle festive & hivernale sobre | Enveloppe 3D classique |
| **`casino-clandestin`** *(cette branche)* | Salon Privé Monte Carlo — Casino Clandestin du Pôle Nord | Carte à jouer 3D & feuille d'or |
| **`brainrot`** | Parodie *Italian Brainrot Edition* | Enveloppe & équipage Brainrot |
| **`flash-mcqueen`** | Édition Flash McQueen #95 — Route 66 & Radiator Springs | Stand Pit-Stop #95 & feux de départ |

---

## Direction Artistique (`casino-clandestin`)

- **Concept visuel** : Un **salon privé nocturne et tactile** (*Monte Carlo* version Pôle Nord), volontairement sobre et luxueux, sans néon artificiel : ambiance feutrée, éclairage de lampe de table et finitions métalliques.
- **Palette de couleurs** *(tokens Tailwind CSS v4 dans `src/index.css`)* :
  - **Nuit & obsidienne** (`#060e0c` / `#0a1714`) pour l'obscurité du cercle privé.
  - **Tapis baize** (`#0e241e` / `#14332a` / `#1b4338`) évoquant le feutre des tables de jeu.
  - **Velours bordeaux** (`#7a182c` / `#480c18`) pour les actions et cartes.
  - **Or champagne & laiton brossé** (`#e3c27a` / `#f5dfb0` / `#a87e2e`) pour les filets, gravures et reflets.
  - **Ivoire** (`#f6efe0`) pour une haute lisibilité sur fond sombre.
- **Typographie** :
  - **Titres (`--font-display`)** : *Playfair Display* — serif élégant et contrasté.
  - **Gravures & badges (`--font-engraved`)** : *Cinzel* — aspect gravé sur plaque de laiton (*« Cercle Privé de Décembre »*).
  - **Interface (`--font-sans`)** : *Plus Jakarta Sans* — claire et moderne.
- **Détails signature** :
  - **Révélation par carte à jouer 3D (`CardReveal.jsx`)** : confirmation « sous la table », reflet métallique doré piloté par GSAP au mouvement/survol, retournement 3D (`rotateY 180°`), 3 enseignes mécaniques (`♠`, `♥`, `♦`) et éclats d'enseignes GSAP avec prénom en feuille d'or.

---

## Fonctionnalités

1. **Accueil (`Landing`)**
   - Mise en scène « Cercle Privé de Décembre » expliquant les 3 étapes (inscription des joueurs, battage des cartes par le croupier, retournement sous la table).
   - Bouton d'action principal menant à la saisie des participants.

2. **Saisie des participants (`Participants`)**
   - Ajout de prénoms via le bouton dédié ou la touche `Entrée`.
   - Validations : refus des champs vides (ou espaces) et des doublons (insensible à la casse après `trim`).
   - Minimum **3 participants** requis pour lancer le tirage.
   - Liste dynamique avec animations d'entrée et de sortie.

3. **Tirage & Révélation anti-spoiler (`DrawReveal` & `CardReveal`)**
   - **Dérangement strict** (`giver !== receiver`) : impossible de se piocher soi-même.
   - **Parcours Pass & Play** : chaque joueur confirme son identité à l'abri des regards, retourne sa carte 3D puis la remet face cachée avant de passer l'appareil au suivant.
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
├── components/      # Landing, Participants, DrawReveal, CardReveal, Header, OrganizerModal
├── logic/           # draw.js, participants.js, storage.js
├── App.jsx
├── index.css        # Configuration Tailwind CSS v4 & tokens Casino Clandestin
└── main.jsx
```
