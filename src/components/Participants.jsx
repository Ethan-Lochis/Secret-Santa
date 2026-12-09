import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'

import {
  MIN_PARTICIPANTS,
  getRemainingMinimumCount,
  validateParticipantName,
} from '../logic/participants'
import { BRAINROT_CREW, getCrewMemberForIndex } from '../logic/brainrotCrew'

import decoTopLeft from '../assets/figma/b903d.svg'
import decoBottomRight from '../assets/figma/9872b.svg'
import backArrowIcon from '../assets/figma/64f80.svg'
import usersIcon from '../assets/figma/6f179.svg'
import plusIcon from '../assets/figma/96d18.svg'
import drawArrowIcon from '../assets/figma/c3b9d.svg'

/**
 * Écran 2 — Saisie des participants (Pass & Play — Secret Brainrot).
 * Permet d'ajouter/supprimer des prénoms avec validation (non vide, sans doublon)
 * et bloque le tirage tant qu'il y a moins de 3 participants.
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
        rotation: 48,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(decoRightRef.current, {
        y: 14,
        rotation: -36,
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

  const countLabel = `${count} brainrot${count > 1 ? 's' : ''}`

  return (
    <section
      className="relative flex-1 overflow-x-clip"
      aria-labelledby="participants-title"
    >
      {/* Décors d'arrière-plan */}
      <div
        ref={decoLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-14 size-44 rotate-45 opacity-30 sm:-left-12 sm:top-14 sm:size-48"
      >
        <img src={decoTopLeft} alt="" className="size-full object-contain" />
      </div>

      <div
        ref={decoRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -right-14 size-48 -rotate-45 opacity-30 sm:-bottom-10 sm:right-2 sm:size-56"
      >
        <img src={decoBottomRight} alt="" className="size-full object-contain" />
      </div>

      {/* Contenu principal centré */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-20 pt-4 sm:px-8 sm:pt-8 md:px-12">
        {/* Bouton Retour */}
        <div className="mb-6 sm:mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 py-2 text-sm font-bold text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            <img
              src={backArrowIcon}
              alt=""
              aria-hidden="true"
              width={17}
              height={17}
              className="size-4.5 shrink-0"
            />
            <span>Retour</span>
          </button>
        </div>

        {/* En-tête de page + compteur */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-eyebrow-wide text-pink">
              Étape 1 sur 2 · La squadra
            </p>
            <h1
              id="participants-title"
              className="font-display-brainrot mt-2 text-4xl font-black uppercase leading-none tracking-hero text-ink sm:text-5xl md:text-6xl"
            >
              Qui rentre dans le <span className="text-pink">multivers</span> ?
            </h1>
            <p className="mt-2.5 text-sm font-medium text-muted">
              Tralalero vérifie qu&apos;il n&apos;y a aucun doublon, pas de panique.
            </p>
          </div>

          <div
            aria-live="polite"
            className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink bg-lime px-4 py-2 shadow-sticker"
          >
            <img
              src={usersIcon}
              alt=""
              aria-hidden="true"
              width={17}
              height={17}
              className="size-4.5 shrink-0"
            />
            <span className="tabular-nums text-sm font-black uppercase tracking-wide text-ink">
              {countLabel}
            </span>
          </div>
        </div>

        {/* Carte principale de saisie et liste */}
        <div className="mt-8 rounded-card border-3 border-ink bg-surface p-5 shadow-card-ink sm:mt-9 sm:p-8">
          <form onSubmit={handleSubmit} noValidate>
            <label
              htmlFor="participant-name"
              className="block text-sm font-extrabold uppercase tracking-wide text-ink"
            >
              Ajouter un prénom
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
                placeholder="Ex. Tralalero, Ballerina, Lucas..."
                autoComplete="off"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'participant-error' : undefined}
                animate={
                  shakeKey > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined
                }
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`min-h-14 flex-1 rounded-2xl border-2 bg-cream px-5 text-base font-semibold text-ink placeholder:text-muted/75 transition-colors focus:outline-none focus:ring-2 ${
                  error
                    ? 'border-pink focus:border-pink focus:ring-pink/20'
                    : 'border-ink/25 focus:border-ink focus:ring-ink/15'
                }`}
              />

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-pink px-6 text-base font-bold text-surface shadow-cta transition-colors hover:bg-pink-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <img
                  src={plusIcon}
                  alt=""
                  aria-hidden="true"
                  width={19}
                  height={19}
                  className="size-4.5 shrink-0"
                />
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
                  className="mt-2.5 text-sm font-bold text-pink"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          {/* Séparateur */}
          <div className="my-7 h-0.5 w-full bg-sand" aria-hidden="true" />

          {/* Liste des participants ou état vide */}
          <AnimatePresence mode="wait" initial={false}>
            {count === 0 ? (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-48 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-ink/25 bg-cream/60 p-6 text-center"
              >
                <img
                  src={BRAINROT_CREW[0].image}
                  alt={BRAINROT_CREW[0].name}
                  width={72}
                  height={72}
                  className="size-18 shrink-0 rounded-2xl border-2 border-ink bg-cream object-cover shadow-sticker"
                />
                <p className="font-display-brainrot mt-3 text-xl font-black uppercase text-ink">
                  Le traîneau est encore vide, fréro
                </p>
                <p className="mt-1 text-sm font-medium text-muted">
                  Tralalero attend au moins 3 participants pour lancer la dinguerie.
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
                  {participants.map((participant, index) => {
                    const mascot = getCrewMemberForIndex(index)
                    return (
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
                        className="flex items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-cream py-2 pl-2.5 pr-2 shadow-card-soft"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={mascot.image}
                            alt=""
                            aria-hidden="true"
                            width={38}
                            height={38}
                            className="size-9.5 shrink-0 rounded-xl border-2 border-ink bg-surface object-cover"
                          />
                          <div className="min-w-0">
                            <span className="block truncate text-base font-bold text-ink">
                              {participant}
                            </span>
                            <span className="block truncate text-xs font-semibold text-muted">
                              Team {mascot.name.split(' ')[0]} · #{String(index + 1).padStart(2, '0')}
                            </span>
                          </div>
                        </div>

                      <motion.button
                        type="button"
                        onClick={() => onRemoveParticipant(participant)}
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        aria-label={`Supprimer ${participant}`}
                        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-muted transition-colors hover:bg-pink-tint hover:text-pink focus:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                      >
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="size-4.5"
                        >
                          <path d="M5 5l10 10M15 5L5 15" />
                        </svg>
                      </motion.button>
                    </motion.li>
                    )
                  })}
                </AnimatePresence>
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Barre d'action inférieure */}
        <div className="mt-7 flex flex-col gap-4 rounded-card border-3 border-ink bg-ink px-5 py-4 shadow-card-ink sm:flex-row sm:items-center sm:justify-between sm:pl-6 sm:pr-4">
          <p aria-live="polite" className="text-sm font-medium text-surface">
            {canStart ? (
              <>
                <span className="font-black text-lime">{count}</span>{' '}
                participants prêts pour le tirage !
              </>
            ) : (
              <>
                Encore{' '}
                <span className="font-black text-lime">{remaining}</span>{' '}
                personne{remaining > 1 ? 's' : ''} minimum
              </>
            )}
          </p>

          <motion.button
            type="button"
            disabled={!canStart}
            onClick={onLaunchDraw}
            whileHover={canStart ? { y: -2 } : undefined}
            whileTap={canStart ? { y: 2 } : undefined}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-ink bg-lime px-5 text-base font-black text-ink transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${
              canStart
                ? 'cursor-pointer opacity-100 hover:brightness-105'
                : 'cursor-not-allowed opacity-35'
            }`}
          >
            <span>Faire le tirage</span>
            <img
              src={drawArrowIcon}
              alt=""
              aria-hidden="true"
              width={18}
              height={18}
              className="size-4.5 shrink-0"
            />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
