# Secret Santa — Édition Pull Moche de Noël (Branche `pull-moche`)

> **Branche par défaut du dépôt.** Cette version propose une **direction artistique kitsch assumée « Pull Moche de Noël »**, chaleureuse et festive, tout en conservant le parcours **Pass & Play** 100 % local et sans spoiler.

Les deux branches les plus avancées sont celle-ci et `casino-clandestin`; les autres sont des versions plus anciennes ou des tests.

**Aperçus en ligne :**
- **Pull Moche (`pull-moche`) :** [secret-santa-eta-lac.vercel.app](https://secret-santa-eta-lac.vercel.app)
- **Casino Clandestin (`casino-clandestin`) :** [secret-santa-casino.vercel.app](https://secret-santa-casino.vercel.app)

---

## Présentation & Variantes du dépôt

Ce projet est une *Single Page Application* (SPA) **Pass & Play** : un seul téléphone ou tablette que l'on se passe de main en main pour organiser un Secret Santa sans créer de compte, sans e-mail et sans risque de spoiler.

Le dépôt est organisé en plusieurs branches explorant chacune une **Direction Artistique (DA)** différente à partir du même socle fonctionnel :

| Branche | Thème / Direction Artistique | Révélation |
| :--- | :--- | :--- |
| **`pull-moche`** *(défaut)* | Kitsch assumé « Pull Moche de Noël » (tricot Fair Isle & guirlandes) | Enveloppe & guirlande lumineuse |
| **`Base`** | Version socle festive & hivernale sobre | Enveloppe 3D classique |
| **`casino-clandestin`** | Salon Privé Monte Carlo — Casino Clandestin du Pôle Nord | Carte à jouer 3D & feuille d'or |
| **`brainrot`** | Parodie *Italian Brainrot Edition* | Enveloppe & équipage Brainrot |
| **`flash-mcqueen`** | Édition Flash McQueen #95 — Route 66 & Radiator Springs | Stand Pit-Stop #95 & feux de départ |

---

## Direction Artistique (`pull-moche`)

- **Concept visuel** : Un pull de Noël tricoté assumé, joyeux et tactile, inspiré des motifs Fair Isle et des décorations lumineuses de fin d'année.
- **Palette de couleurs** *(tokens Tailwind CSS v4 dans `src/index.css`)* :
  - **Crème tricoté** (`#fdf6e7` / `#f4e4c1`) et blanc surface pour garder une excellente lisibilité.
  - **Vert sapin** (`#0f4c3a`) pour l'encre, les bordures et les contrastes principaux.
  - **Rouge canneberge** (`#d62828`), **vert houx** (`#198754`) et **or guirlande** (`#f4b41a`) pour les accents festifs et les ampoules.
- **Typographie** :
  - **Titres (`--font-display`)** : *Fredoka* — ronde, expressive et chaleureuse.
  - **Corps (`--font-sans`)** : *DM Sans* — nette et lisible sur mobile.
- **Détails signature** :
  - **Guirlande lumineuse animée (`FairyLights.jsx`)** accrochée sous le col Fair Isle et pilotée par GSAP.
  - **Effets de mailles & patchs cousus** (`patch-stitched-dark-sm`, points de couture `--color-knit-stitch`).

---

## Fonctionnalités

1. **Accueil (`Landing`)**
   - Présentation festive avec animation d'entrée (Motion + GSAP) et guirlande clignotante.
   - Bouton d'action principal menant à la saisie des participants.

2. **Saisie des participants (`Participants`)**
   - Ajout de prénoms via le bouton dédié ou la touche `Entrée`.
   - Validations : refus des champs vides (ou espaces) et des doublons (insensible à la casse après `trim`).
   - Minimum **3 participants** requis pour lancer le tirage.
   - Animations d'ajout et de suppression dans la liste.

3. **Tirage & Révélation anti-spoiler (`DrawReveal` & `EnvelopeReveal`)**
   - **Dérangement strict** (`giver !== receiver`) : impossible de se tirer soi-même.
   - **Parcours Pass & Play** : chaque participant sélectionne son nom, ouvre son enveloppe animée, découvre sa cible puis referme son tour avant de passer l'appareil au suivant.
   - **Vue Organisateur protégée (`OrganizerModal`)** : récapitulatif complet protégé par une modale de confirmation anti-spoiler.
   - **Persistance locale** : la session (participants, tirage, progression) est sauvegardée dans `localStorage`.

---

## Stack technique

- **Framework** : React 19 + Vite
- **Styling** : Tailwind CSS v4 (100 % basé sur des design tokens dans `src/index.css`, support light/dark)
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
├── components/      # Landing, Participants, DrawReveal, EnvelopeReveal, FairyLights, Header, OrganizerModal
├── logic/           # draw.js, participants.js, storage.js
├── App.jsx
├── index.css        # Configuration Tailwind CSS v4 & tokens Pull Moche
└── main.jsx
```
