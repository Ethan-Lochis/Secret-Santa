---
description: Règles et contraintes du mini-projet SPA Secret Santa (Pass & Play)
---

# Règles du Projet — Secret Santa (SPA Pass & Play)

Ces règles s'appliquent à tout développement dans ce dépôt.

## 1. Stack & Contraintes Techniques
- **Framework** : React initialisé avec Vite.
- **Styling** : Utiliser exclusivement **Tailwind CSS v4** (thème personnalisé) ou **StyleX** (architecture atomique, tokens/thèmes). Privilégier une approche **mobile-first** adaptée aux écrans mobile et tablette (mode Pass & Play).
- **Aucune valeur en dur (Zéro hardcoding)** :
  - Interdiction stricte d'utiliser des valeurs en dur dans les composants ou le CSS hors du bloc de configuration du thème (pas de valeurs arbitraires Tailwind `bg-[#...]`, `text-[13px]`, pas de couleurs hex/rgb/hsl en dur dans le JSX, pas de styles inline).
  - Centraliser **tous** les tokens visuels (couleurs sémantiques, variantes light/dark, polices, tailles de base, etc.) dans le fichier CSS global avec l'architecture Tailwind CSS v4 :
    - `@import "tailwindcss";`
    - `@custom-variant dark (&:where(.dark, .dark *));` (pour le support du mode sombre via classe `.dark`)
    - `@theme { ... }` pour définir les tokens (`--font-*`, `--color-*`, etc.) et les consommer uniquement via les classes utilitaires générées (`bg-...`, `text-...`, `font-...`).
    - `@utility ...` pour les utilitaires complexes ou dégradés personnalisés (`linear-gradient(...)`).
    - Référencer les tokens via `var(--...)` dans les règles CSS de base (ex. `body { font-family: var(--font-sans), sans-serif; }`).
- **Animations** : Les animations clés (transitions d'écrans, ajout/suppression dans la liste, révélation du tirage, éléments décoratifs d'accueil) **doivent** être pilotées par **Motion (`motion/react`)**, **GSAP** ou **Anime.js**. Ne pas se limiter à de simples transitions CSS.
- **Persistance (Bonus)** : Sauvegarder la liste des participants, le tirage et l'état de progression dans `localStorage` pour conserver la session après rechargement.
- **Livrable Git** : Ne jamais commiter `node_modules` (maintenir un `.gitignore` propre) et garder le build compatible avec un déploiement GitHub Pages ou Vercel.

## 2. Architecture & Qualité du Code
- Découper l'interface en composants React clairs et réutilisables, avec séparation nette entre logique métier (validation, tirage, persistance) et présentation.
- Commenter le code de manière pertinente (notamment l'algorithme de tirage, les validations et la gestion d'état).
- Soigner les états vides, les messages d'erreur explicites et l'accessibilité (navigation clavier, touche `Entrée`, contrastes, zones tactiles suffisantes sur mobile).

## 3. Cahier des Charges Fonctionnel (3 Écrans)

### Écran 1 — Accueil (Landing)
- Présenter le concept avec une identité visuelle soignée (ambiance festive, hivernale ou décalée).
- Inclure une animation d'entrée pilotée par la librairie d'animation (éléments décoratifs, typographie, apparition du contenu).
- Fournir un bouton d'action principal (CTA) menant à la configuration du tirage.

### Écran 2 — Saisie des participants
- Champ d'ajout de prénom validable via le bouton dédié **et** la touche `Entrée`.
- **Validations obligatoires** :
  - Interdire les champs vides (ou uniquement composés d'espaces).
  - Interdire les doublons de manière **insensible à la casse** (ex. `"Lucas"` == `"lucas"`, après trim).
  - Afficher un message d'erreur clair en cas d'invalidité.
- Affichage dynamique de la liste avec bouton de suppression par participant.
- Animer l'entrée et la sortie de chaque élément lors de l'ajout ou de la suppression.
- Bloquer le lancement du tirage tant qu'il y a moins de **3 participants** (avec indication claire à l'utilisateur).

### Écran 3 — Tirage & Révélation (Anti-Spoiler)
- **Algorithme de tirage** : Garantir qu'aucun participant ne puisse s'offrir un cadeau à lui-même (dérangement strict : `giver !== receiver` pour chaque paire).
- **Parcours anti-spoiler** :
  - Ne jamais afficher toutes les paires en clair simultanément par défaut.
  - Chaque participant clique sur son nom, déclenche une animation de révélation dédiée (carte retournée, enveloppe, machine à sous, etc.) pour voir à qui il offre un cadeau, puis referme/valide son tour avant de passer l'appareil au suivant.
- **Vue Organisateur protégée** :
  - Bouton « Voir le récapitulatif complet » protégé par une modale de confirmation explicite (« Êtes-vous sûr ? Attention aux spoilers ») avant d'afficher toutes les combinaisons.

## 4. Suivi Kanban sur Trello (Obligatoire)
- **Tableau Trello** : [Secret Santa — SPA Pass & Play](https://trello.com/b/ARgo9mi9/secret-santa-spa-pass-play)
  - `boardId` : `ari:cloud:trello::board/workspace/682dc4bdf58f2c3b44c3901a/6b19542672cd3b89a6febb89`
  - Colonnes Kanban :
    - **À faire** : `ari:cloud:trello::list/workspace/682dc4bdf58f2c3b44c3901a/6b19542f380e84c3a2d7b8d7`
    - **En cours** : `ari:cloud:trello::list/workspace/682dc4bdf58f2c3b44c3901a/6b19542fd41276185ea1705e`
    - **Fini** : `ari:cloud:trello::list/workspace/682dc4bdf58f2c3b44c3901a/6b195430c94c2104883306ba`
- **Règle de mise à jour** :
  - Toujours garder ce tableau Trello à jour tout au long du développement (charger le skill `trello-use` avant tout appel aux outils Trello).
  - Déplacer le ticket correspondant dans **En cours** au début d'une tâche, puis dans **Fini** (et le marquer terminé si pertinent) une fois la tâche validée.
  - Ajouter de nouveaux tickets si de nouvelles tâches ou corrections apparaissent.
