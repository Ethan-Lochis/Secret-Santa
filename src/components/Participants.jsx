import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'

import {
  MIN_PARTICIPANTS,
  getRemainingMinimumCount,
  validateParticipantName,
} from '../logic/participants'

/**
 * Écran 2 — Saisie des participants (Grille de départ Flash McQueen).
 * Permet d'ajouter/supprimer des prénoms avec validation (non vide, sans doublon)
 * et bloque le tirage tant qu'il y a moins de 3 pilotes.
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
        rotation: 24,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(decoRightRef.current, {
        y: 14,
        rotation: -18,
        duration: 4.8,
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

  const countLabel = `${count} pilote${count > 1 ? 's' : ''} engagé${count > 1 ? 's' : ''}`

  return (
    <section
      className="relative flex flex-1 flex-col overflow-clip"
      aria-labelledby="participants-title"
    >
      {/* Décors racing d'arrière-plan */}
      <div
        ref={decoLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 top-14 size-36 rotate-12 opacity-15 sm:-left-8 sm:top-14 sm:size-44"
      >
        <svg viewBox="0 0 120 120" fill="none" className="size-full text-mcqueen">
          <path
            d="M72 8L22 66h34l-10 46 52-60H64l8-44z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div
        ref={decoRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 size-40 -rotate-12 opacity-15 sm:-bottom-8 sm:right-2 sm:size-48"
      >
        <svg viewBox="0 0 120 120" fill="none" className="size-full text-asphalt">
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="12" />
          <circle cx="60" cy="60" r="18" stroke="currentColor" strokeWidth="8" />
        </svg>
      </div>

      {/* Conteneur principal centré */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-6 pt-2 sm:px-8 sm:pt-3 md:px-12">
        {/* Bouton Retour */}
        <div className="mb-3 sm:mb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 py-2 text-sm font-bold text-asphalt/70 transition-colors hover:text-asphalt focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-4.5 shrink-0"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>Retour</span>
          </button>
        </div>

        {/* En-tête de page + compteur */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-mcqueen">
              Étape 1 sur 2 &middot; La grille de départ
            </p>
            <h1
              id="participants-title"
              className="font-display-racing mt-2 text-4xl leading-none tracking-hero text-asphalt sm:text-5xl md:text-6xl"
            >
              Les pilotes en piste
            </h1>
          </div>

          <div
            aria-live="polite"
            className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-sand bg-surface/80 px-4 py-2"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-4.5 shrink-0 text-mcqueen"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span className="tabular-nums text-sm font-bold text-asphalt">
              {countLabel}
            </span>
          </div>
        </div>

        {/* Carte principale de saisie et liste */}
        <div className="mt-5 overflow-hidden rounded-card border-2 border-asphalt bg-surface/95 shadow-card-sand sm:mt-6">
          <div
            aria-hidden="true"
            className="bg-racing-ribbon h-2.5 w-full border-b-2 border-asphalt"
          />
          <div className="p-5 sm:p-6">
            <form onSubmit={handleSubmit} noValidate>
              <label
                htmlFor="participant-name"
                className="block text-sm font-bold text-asphalt"
              >
                Ajouter un pilote (ou un mécano)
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
                  placeholder="Ex. Flash, Martin, Sally…"
                  autoComplete="off"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'participant-error' : undefined}
                  animate={
                    shakeKey > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined
                  }
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className={`min-h-14 flex-1 rounded-2xl border-2 bg-cream px-5 text-base font-semibold text-asphalt placeholder:text-asphalt/50 transition-colors focus:outline-none focus:ring-2 ${
                    error
                      ? 'border-mcqueen focus:border-mcqueen focus:ring-mcqueen/15'
                      : 'border-sand focus:border-asphalt focus:ring-asphalt/15'
                  }`}
                />

                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                  className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-asphalt bg-asphalt px-6 text-base font-bold text-surface transition-colors hover:bg-asphalt-light focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-4.5 shrink-0 text-bolt"
                  >
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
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
                    className="mt-2.5 text-sm font-semibold text-mcqueen"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

            {/* Séparateur */}
            <div className="my-5 h-px w-full bg-sand" aria-hidden="true" />

            {/* Liste des participants ou état vide */}
            <AnimatePresence mode="wait" initial={false}>
              {count === 0 ? (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-36 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sand p-5 text-center"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-9 shrink-0 text-mcqueen"
                  >
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <line x1="4" x2="4" y1="22" y2="15" />
                  </svg>
                  <p className="font-display-racing mt-3 text-xl text-asphalt">
                    La grille est encore vide
                  </p>
                  <p className="mt-1 text-sm text-asphalt/70">
                    Ajoutez au moins 3 pilotes pour lancer le Grand Prix des cadeaux.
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
                  aria-label="Liste des pilotes"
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
                        className="flex items-center justify-between gap-3 rounded-2xl border-2 border-sand bg-cream py-2 pl-3 pr-2"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="font-display-racing grid size-8 shrink-0 place-items-center rounded-xl bg-asphalt tabular-nums text-xs text-bolt">
                            #{String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate text-base font-bold text-asphalt">
                            {participant}
                          </span>
                        </div>

                        <motion.button
                          type="button"
                          onClick={() => onRemoveParticipant(participant)}
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.94 }}
                          aria-label={`Supprimer ${participant}`}
                          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-asphalt/60 transition-colors hover:bg-mcqueen/10 hover:text-mcqueen focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen"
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
        </div>

        {/* Barre d'action inférieure */}
        <div className="mt-5 flex flex-col gap-4 rounded-2xl border-2 border-asphalt bg-asphalt px-5 py-4 shadow-card-sand sm:flex-row sm:items-center sm:justify-between sm:pl-6 sm:pr-4">
          <p aria-live="polite" className="text-sm text-surface">
            {canStart ? (
              <>
                <span className="font-bold text-bolt">{count}</span>{' '}
                pilotes prêts sur la grille !
              </>
            ) : (
              <>
                Encore{' '}
                <span className="font-bold text-bolt">{remaining}</span>{' '}
                pilote{remaining > 1 ? 's' : ''} minimum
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
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-bolt px-5 text-base font-bold text-asphalt transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-asphalt ${
              canStart
                ? 'cursor-pointer opacity-100 hover:brightness-105'
                : 'cursor-not-allowed opacity-35'
            }`}
          >
            <span>Lancer le tirage</span>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="size-4.5 shrink-0 text-mcqueen"
            >
              <path d="M13.5 2L4.5 13.5h6.5L9.5 22l10-12h-6.5L13.5 2z" />
            </svg>
          </motion.button>
        </div>
      </div>
    </section>
  )
}
