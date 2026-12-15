# Secret Brainrot — Secret Santa (Branche `brainrot`)

> **Avertissement — Projet à but parodique**
> Cette branche (`brainrot`) est une **version parodique et humoristique** de l'application Secret Santa (Pass & Play), librement inspirée des mèmes *Italian Brainrot*. Elle est réalisée uniquement à des fins de divertissement et de démonstration technique.

---

## Présentation & Variantes du dépôt

**Secret Brainrot** est une *Single Page Application* (SPA) en mode **Pass & Play** (un seul appareil que l'on se passe de main en main) pour organiser un tirage au sort Secret Santa sans spoiler, revisitée avec l'équipage :

- **Tralalero Tralala** — *Arbitre anti-triche*
- **Ballerina Cappuccina** — *Gardienne des secrets*
- **Bombardiro Crocodilo** — *Livreur de dingueries*

| Branche | Thème / Direction Artistique | Révélation |
| :--- | :--- | :--- |
| **`pull-moche`** *(défaut)* | Kitsch assumé « Pull Moche de Noël » (tricot Fair Isle & guirlandes) | Enveloppe & guirlande lumineuse |
| **`Base`** | Version socle festive & hivernale sobre | Enveloppe 3D classique |
| **`casino-clandestin`** | Salon Privé Monte Carlo — Casino Clandestin du Pôle Nord | Carte à jouer 3D & feuille d'or |
| **`brainrot`** *(cette branche)* | Parodie *Italian Brainrot Edition* | Enveloppe & équipage Brainrot |
| **`flash-mcqueen`** | Édition Flash McQueen #95 — Route 66 & Radiator Springs | Stand Pit-Stop #95 & feux de départ |

---

## Direction Artistique (`brainrot`)

- **Concept visuel** : Une esthétique **néo-brutaliste pop / sticker** assumée, inspirée des formats mèmes internet, avec badges inclinés, bordures noires épaisses et ombres franches (`shadow-sticker`).
- **Palette de couleurs** *(tokens Tailwind CSS v4 dans `src/index.css`)* :
  - **Crème pop** (`#f8f6ee` / `#ede9da`) et blanc surface pour faire ressortir les stickers.
  - **Encre noire** (`#18181b`) très contrastée pour les contours, ombres portées et typographies massives.
  - **Rose électrique** (`#ff2e63`) et **vert citron acide** (`#d4ff00`) pour un duo néon/pop ultra énergique.
- **Typographie** :
  - **Titres (`--font-display`)** : *Rubik* (gras/black, capitales serrées) pour un impact maximal façon mème.
  - **Corps (`--font-sans`)** : *DM Sans* — lisible et structurée pour les formulaires et messages.
- **Détails signature** :
  - Portraits et visuels parodiques dédiés (`brainrot-hero.jpg`, `tralalero.jpg`, `ballerina.jpg`, `bombardiro.jpg`).
  - Logique d'équipage dédiée dans `src/logic/brainrotCrew.js`.

---

## Fonctionnalités

1. **Accueil (`Landing`)**
   - Identité visuelle dédiée à l'édition parodique avec animations d'entrée.
   - Accès rapide à la configuration du tirage.

2. **Saisie des participants (`Participants`)**
   - Ajout de prénoms via le bouton dédié ou la touche `Entrée`.
   - Validation : champs vides refusés, doublons interdits (insensible à la casse après `trim`).
   - Minimum **3 participants** requis pour lancer le tirage.
   - Suppression dynamique avec animations d'entrée/sortie.

3. **Tirage & Révélation anti-spoiler (`DrawReveal` & `EnvelopeReveal`)**
   - **Dérangement strict** (`giver !== receiver`) : personne ne peut se tirer soi-même.
   - **Parcours Pass & Play** : chaque participant clique sur son nom, révèle sa cible via une enveloppe animée, puis referme son tour avant de passer l'appareil au suivant.
   - **Vue Organisateur protégée (`OrganizerModal`)** : accès au récapitulatif complet derrière une modale de confirmation anti-spoiler.
   - **Persistance locale** : la session (participants, tirage, progression) est sauvegardée dans `localStorage`.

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

## Structure principale

```text
src/
├── assets/          # Illustrations (dont les visuels parodiques Brainrot)
├── components/      # Landing, Participants, DrawReveal, EnvelopeReveal, Header, OrganizerModal
├── logic/           # brainrotCrew.js, draw.js, participants.js, storage.js
├── App.jsx
├── index.css        # Configuration Tailwind CSS v4 & tokens
└── main.jsx
```
