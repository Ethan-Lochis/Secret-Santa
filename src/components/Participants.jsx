import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'

import {
  MIN_PARTICIPANTS,
  getRemainingMinimumCount,
  validateParticipantName,
} from '../logic/participants'

/**
 * Écran 2 — Saisie des participants (Table du Casino Clandestin).
 * Ajout via bouton ou touche Entrée, validation stricte (non vide, anti-doublon insensible à la casse),
 * animations d'entrée/sortie et blocage du tirage tant qu'il y a moins de 3 joueurs.
 */
export default function Participants({
  participants,
  onAddParticipant,
  onRemoveParticipant,
  onBack,
  onLaunchDraw,
}) {
  const [nameInput, setNameInput] = useState('')
  const [error, setError] = useState(null)
  const [shakeKey, setShakeKey] = useState(0)

  const inputRef = useRef(null)
  const decoLeftRef = useRef(null)
  const decoRightRef = useRef(null)

  const count = participants.length
  const remaining = getRemainingMinimumCount(count)
  const canStart = count >= MIN_PARTICIPANTS

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(decoLeftRef.current, {
        y: -12,
        rotation: 12,
        duration: 4.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(decoRightRef.current, {
        y: 14,
        rotation: -12,
        duration: 5.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    })

    return () => mm.revert()
  }, [])

  function handleSubmit(event) {
    event.preventDefault()

    const result = validateParticipantName(nameInput, participants)
    if (!result.valid) {
      setError(result.error)
      setShakeKey((k) => k + 1)
      inputRef.current?.focus()
      return
    }

    onAddParticipant(result.normalized)
    setNameInput('')
    setError(null)
    inputRef.current?.focus()
  }

  function handleInputChange(event) {
    setNameInput(event.target.value)
    if (error) {
      setError(null)
    }
  }

  const countLabel = `${count} joueur${count > 1 ? 's' : ''}`

  return (
    <section
      className="relative flex-1 overflow-x-clip"
      aria-labelledby="participants-title"
    >
      {/* Enseignes de fond */}
      <div
        ref={decoLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-16 select-none font-serif-display text-hero-xl text-brass-tint opacity-60 sm:left-4"
      >
        ♣
      </div>

      <div
        ref={decoRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 right-4 select-none font-serif-display text-hero-xl text-velvet-tint opacity-80 sm:right-10"
      >
        ♥
      </div>

      {/* Conteneur principal centré */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-20 pt-4 sm:px-8 sm:pt-8 md:px-12">
        {/* Bouton Retour */}
        <div className="mb-6 sm:mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 py-2 text-sm font-semibold text-ivory-muted transition-colors hover:text-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-4.5 shrink-0"
            >
              <path d="M16 10H4M9 5l-5 5 5 5" />
            </svg>
            <span>Retour au salon</span>
          </button>
        </div>

        {/* En-tête de page + compteur */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
              Étape 1 sur 2 · La table
            </p>
            <h1
              id="participants-title"
              className="font-serif-display mt-2 text-4xl font-black leading-none tracking-hero text-ivory sm:text-5xl md:text-6xl"
            >
              Les joueurs du <span className="italic text-champagne">cercle</span>
            </h1>
          </div>

          <div
            aria-live="polite"
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-brass-line-strong bg-baize/90 px-4 py-2"
          >
            <span
              aria-hidden="true"
              className="font-serif-display text-sm text-champagne"
            >
              ✦
            </span>
            <span className="tabular-nums text-sm font-bold text-ivory">
              {countLabel}
            </span>
          </div>
        </div>

        {/* Carte principale de saisie et liste (tapis de jeu encadré de laiton) */}
        <div className="bg-baize-card shadow-speakeasy mt-8 rounded-card-lg border border-brass-line p-5 sm:mt-9 sm:p-8">
          <form onSubmit={handleSubmit} noValidate>
            <label
              htmlFor="participant-name"
              className="block text-sm font-semibold text-champagne"
            >
              Inscrire un prénom à la table
            </label>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <motion.input
                key={shakeKey}
                ref={inputRef}
                id="participant-name"
                name="participantName"
                type="text"
                maxLength={40}
                enterKeyHint="done"
                value={nameInput}
                onChange={handleInputChange}
                placeholder="Ex. Camille"
                autoComplete="off"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'participant-error' : undefined}
                animate={
                  shakeKey > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined
                }
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`min-h-14 flex-1 rounded-2xl border bg-night/90 px-5 text-base font-medium text-ivory placeholder:text-ivory-dim transition-colors focus:outline-none focus:ring-2 ${
                  error
                    ? 'border-neon-ruby focus:border-neon-ruby focus:ring-neon-glow'
                    : 'border-brass-line-strong focus:border-champagne focus:ring-gold-glow'
                }`}
              />

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                className="bg-brass-gradient shadow-brass-pill inline-flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 text-base font-bold text-night transition-all hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-baize"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="size-4.5 shrink-0"
                >
                  <path d="M10 4v12M4 10h12" />
                </svg>
                <span>Ajouter</span>
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.p
                  key={error}
                  id="participant-error"
                  role="alert"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-2.5 text-sm font-semibold text-neon-ruby"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          {/* Séparateur laiton */}
          <div className="my-7 h-px w-full bg-brass-line" aria-hidden="true" />

          {/* Liste des participants ou état vide */}
          <AnimatePresence mode="wait" initial={false}>
            {count === 0 ? (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-brass-line-strong bg-night/45 p-6 text-center"
              >
                <span
                  aria-hidden="true"
                  className="font-serif-display text-3xl text-champagne"
                >
                  ♠ ✦ ♦
                </span>
                <p className="font-serif-display mt-3 text-xl font-bold text-ivory">
                  La table est encore vide
                </p>
                <p className="mt-1 text-sm text-ivory-muted">
                  Inscrivez au moins 3 convives pour lancer la donne.
                </p>
              </motion.div>
            ) : (
              <motion.ul
                key="participants-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                aria-label="Liste des participants"
              >
                <AnimatePresence initial={false}>
                  {participants.map((participant, index) => (
                    <motion.li
                      key={participant}
                      layout
                      initial={{ opacity: 0, scale: 0.92, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.88, y: -8 }}
                      transition={{
                        duration: 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-brass-line bg-night/75 py-2 pl-3 pr-2 transition-colors hover:border-brass-line-strong"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="font-serif-display grid size-8 shrink-0 place-items-center rounded-xl border border-brass-line-strong bg-velvet-dark tabular-nums text-xs font-bold text-champagne">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate text-base font-semibold text-ivory">
                          {participant}
                        </span>
                      </div>

                      <motion.button
                        type="button"
                        onClick={() => onRemoveParticipant(participant)}
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        aria-label={`Supprimer ${participant}`}
                        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-ivory-dim transition-colors hover:bg-velvet-tint hover:text-neon-ruby focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                      >
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="size-4.5"
                        >
                          <path d="M5 5l10 10M15 5L5 15" />
                        </svg>
                      </motion.button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Barre d'action inférieure velours bordeaux */}
        <div className="bg-velvet-gradient shadow-speakeasy mt-6 flex flex-col gap-4 rounded-2xl border border-brass-line-strong px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:pl-6 sm:pr-4">
          <p aria-live="polite" className="text-sm text-ivory">
            {canStart ? (
              <>
                <span className="font-bold text-champagne">{count}</span>{' '}
                joueurs prêts pour la donne secrète !
              </>
            ) : (
              <>
                Encore{' '}
                <span className="font-bold text-champagne">{remaining}</span>{' '}
                joueur{remaining > 1 ? 's' : ''} minimum avant de distribuer
              </>
            )}
          </p>

          <motion.button
            type="button"
            disabled={!canStart}
            onClick={onLaunchDraw}
            whileHover={canStart ? { y: -1 } : undefined}
            whileTap={canStart ? { scale: 0.98 } : undefined}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            className={`bg-brass-gradient inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-base font-bold text-night transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-velvet-dark ${
              canStart
                ? 'shadow-brass-pill cursor-pointer opacity-100 hover:brightness-105'
                : 'cursor-not-allowed opacity-35'
            }`}
          >
            <span>Distribuer les cartes</span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-4.5 shrink-0"
            >
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </motion.button>
        </div>
      </div>
    </section>
  )
}
