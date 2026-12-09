# Secret Brainrot — Secret Santa (Branche `brainrot`)

> ⚠️ **Avertissement — Projet à but parodique**
> Cette branche (`brainrot`) est une **version parodique et humoristique** de l'application Secret Santa (Pass & Play), librement inspirée des mèmes *Italian Brainrot*. Elle est réalisée uniquement à des fins de divertissement et de démonstration technique.

---

## À propos

**Secret Brainrot** est une application web *Single Page Application* (SPA) en mode **Pass & Play** (un seul appareil que l'on se passe de main en main) pour organiser un tirage au sort Secret Santa sans spoiler, revisitée avec l'équipage :

- **Tralalero Tralala** — *Arbitre anti-triche*
- **Ballerina Cappuccina** — *Gardienne des secrets*
- **Bombardiro Crocodilo** — *Livreur de dingueries*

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
   - Parcours Pass & Play : chaque participant clique sur son nom, révèle sa cible via une enveloppe animée, puis referme son tour avant de passer l'appareil au suivant.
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
