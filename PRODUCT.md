# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Friends and family gathered together in person (or passing around a single shared phone/tablet) who want to organize a Secret Santa gift exchange quickly in French, without creating accounts or managing emails/links.

## Product Purpose

Let a group of 3 or more people run a complete Secret Santa draw on a single device ("Pass & Play"): add participants, compute a valid draw where nobody draws themselves, and let each person privately reveal their recipient one by one without spoiling anyone else.

## Positioning

A 100% local, zero-account, zero-spoiler single-screen Pass & Play Secret Santa experience ("Rien ne quitte cet appareil") with dedicated reveal animations and a protected organizer recap.

## Operating Context

- Used in person on a mobile phone or tablet passed from hand to hand (mobile-first), or on desktop.
- Session state (participants, draw, reveal progression) persists in `localStorage` so a page reload does not lose the ongoing draw.
- Language: French (`fr`).
- Deployment targets: static hosting compatible with GitHub Pages or Vercel.

## Capabilities and Constraints

- **3-screen flow** (per `AGENTS.md`):
  1. **Landing**: Festive concept presentation and primary CTA to start the draw.
  2. **Participants**: Add names via button or `Enter` key; reject empty/whitespace-only names and case-insensitive duplicates (trimmed) with clear error messages; dynamic list with animated add/remove; block draw launch when fewer than 3 participants.
  3. **Draw & Reveal (Anti-Spoiler)**: Strict derangement algorithm (`giver !== receiver` for every pair); never display all pairs in plain text by default; each participant clicks their name, triggers a reveal animation, and hides/confirms before passing the device; organizer "Voir le récapitulatif complet" button protected by an explicit confirmation modal.
- **Scope**: Minimal 3-screen Pass & Play flow as defined in `AGENTS.md` (no accounts, no backend, no exclusion pairs or budget fields).
- **Technical constraints**: React + Vite, Tailwind CSS (or StyleX), Motion (`motion/react`) / GSAP / Anime.js for key animations, accessible keyboard navigation (`Enter`), sufficient touch targets and contrast, no `node_modules` committed.

## Brand Commitments

- Name: **Secret Santa** ("Zéro spoiler").
- Language & tone: French (`fr`), casual, warm, and festive ("Qui gâte qui ?", "Ajoutez vos lutins").
- Static assets: local SVG icons and `/public/snow-svgrepo-com.svg`.

## Evidence on Hand

- Product specification and Kanban rules in `AGENTS.md`.
- Implemented Landing screen (`src/components/Landing.jsx`, `src/components/Header.jsx`) and CSS snowfall background (`src/index.css`, `public/snow-svgrepo-com.svg`).

## Product Principles

1. **Zero-spoiler by default**: Never expose another participant's draw result accidentally; require explicit intent for both individual reveals and the organizer summary.
2. **Pass & Play frictionless flow**: Optimize for passing a single phone around a room—clear touch targets, keyboard `Enter` support, and fast, forgiving validation.
3. **100% local privacy**: Everything runs in the browser (`localStorage` only, no backend or external tracking).
4. **Tactile festive delight**: Key transitions and reveals feel playful and crafted rather than static.

## Accessibility & Inclusion

- Keyboard navigation and `Enter` key submission on participant input.
- Clear, explicit error messages and empty states.
- Sufficient color contrast and mobile-friendly touch targets.
- Respect `prefers-reduced-motion: reduce` for background motion.
