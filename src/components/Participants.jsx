import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'

import {
  MIN_PARTICIPANTS,
  getRemainingMinimumCount,
  validateParticipantName,
} from '../logic/participants'

import decoTopLeft from '../assets/figma/b903d.svg'
import decoBottomRight from '../assets/figma/9872b.svg'
import backArrowIcon from '../assets/figma/64f80.svg'
import usersIcon from '../assets/figma/6f179.svg'
import plusIcon from '../assets/figma/96d18.svg'
import emptyGiftIcon from '../assets/figma/ab9f7.svg'
import drawArrowIcon from '../assets/figma/c3b9d.svg'

/**
 * Écran 2 — Saisie des participants (Pass & Play).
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

  const countLabel = `${count} pull${count > 1 ? 's' : ''} moche${count > 1 ? 's' : ''}`

  return (
    <section
      className="relative flex flex-1 flex-col overflow-clip"
      aria-labelledby="participants-title"
    >
      {/* Décors hivernaux d'arrière-plan */}
      <div
        ref={decoLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-14 size-44 rotate-45 opacity-90 sm:-left-12 sm:top-14 sm:size-48"
      >
        <img src={decoTopLeft} alt="" className="size-full object-contain" />
      </div>

      <div
        ref={decoRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -right-14 size-48 -rotate-45 opacity-90 sm:-bottom-10 sm:right-2 sm:size-56"
      >
        <img src={decoBottomRight} alt="" className="size-full object-contain" />
      </div>

      {/* Conteneur principal centré */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-6 pt-2 sm:px-8 sm:pt-3 md:px-12">
        {/* Bouton Retour */}
        <div className="mb-3 sm:mb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 py-2 text-sm font-bold text-pine/70 transition-colors hover:text-pine focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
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
            <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-cranberry">
              Étape 1 sur 2 · Le casting
            </p>
            <h1
              id="participants-title"
              className="font-display-wonk mt-2 text-4xl font-bold leading-none tracking-hero text-pine sm:text-5xl md:text-6xl"
            >
              La tribu en pull moche
            </h1>
          </div>

          <div
            aria-live="polite"
            className="patch-stitched-dark-sm inline-flex w-fit items-center gap-2 rounded-xl border-2 border-pine bg-gold px-4 py-2 shadow-tag-sand"
          >
            <img
              src={usersIcon}
              alt=""
              aria-hidden="true"
              width={17}
              height={17}
              className="size-4.5 shrink-0"
            />
            <span className="tabular-nums text-sm font-bold text-pine">
              {countLabel}
            </span>
          </div>
        </div>

        {/* Carte principale de saisie et liste — Poche de pull brodée */}
        <div className="patch-stitched-dark mt-5 overflow-hidden rounded-card border-2 border-pine bg-surface/95 shadow-card-sand sm:mt-6">
          <div
            aria-hidden="true"
            className="bg-knit-ribbon h-3.5 w-full border-b-2 border-pine"
          />
          <div className="p-5 sm:p-6">
            <form onSubmit={handleSubmit} noValidate>
              <label
                htmlFor="participant-name"
                className="block text-sm font-bold text-pine"
              >
                Ajouter un lutin (ou un tonton)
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
                  placeholder="Ex. Tata Monique, Kévin…"
                  autoComplete="off"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'participant-error' : undefined}
                animate={
                  shakeKey > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined
                }
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`min-h-14 flex-1 rounded-2xl border-2 bg-cream px-5 text-base font-semibold text-pine placeholder:text-pine/55 transition-colors focus:outline-none focus:ring-2 ${
                  error
                    ? 'border-cranberry focus:border-cranberry focus:ring-cranberry/15'
                    : 'border-sand focus:border-pine focus:ring-pine/15'
                }`}
              />

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-pine px-6 text-base font-bold text-surface transition-colors hover:bg-pine-light focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
                  className="mt-2.5 text-sm font-semibold text-cranberry"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          {/* Séparateur cousu */}
          <div className="my-5 border-t-2 border-dashed border-sand" aria-hidden="true" />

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
                <img
                  src={emptyGiftIcon}
                  alt=""
                  aria-hidden="true"
                  width={35}
                  height={35}
                  className="size-9 shrink-0"
                />
                <p className="font-display-wonk mt-3 text-xl font-bold text-pine">
                  Le salon est encore vide
                </p>
                <p className="mt-1 text-sm text-pine/70">
                  Ajoutez au moins 3 proches (même celui qui offre toujours des
                  chaussettes).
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
                      className="patch-stitched-dark-sm flex items-center justify-between gap-3 rounded-2xl border-2 border-pine bg-cream py-2 pl-3 pr-2 shadow-tag-sand"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        {/* Œillet d'étiquette de col */}
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 rounded-full border border-pine bg-surface"
                        />
                        <span className="font-display-wonk grid size-8 shrink-0 place-items-center rounded-xl border border-pine bg-pine tabular-nums text-xs font-bold text-gold">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate text-base font-bold text-pine">
                          {participant}
                        </span>
                      </div>

                      <motion.button
                        type="button"
                        onClick={() => onRemoveParticipant(participant)}
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        aria-label={`Supprimer ${participant}`}
                        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-pine/60 transition-colors hover:bg-cranberry/10 hover:text-cranberry focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry"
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

        {/* Barre d'action inférieure — Écusson lancement */}
        <div className="patch-stitched mt-5 flex flex-col gap-4 rounded-2xl border-2 border-pine bg-pine px-5 py-4 shadow-card-sand sm:flex-row sm:items-center sm:justify-between sm:pl-6 sm:pr-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Jauge 3 mailles minimum */}
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((slot) => (
                <span
                  key={slot}
                  className={`size-3 rounded-full border border-surface/40 transition-colors ${
                    count > slot ? 'bg-gold bulb-glow-gold' : 'bg-pine-light'
                  }`}
                />
              ))}
            </div>
            <p aria-live="polite" className="text-sm text-surface">
              {canStart ? (
                <>
                  <span className="font-bold text-gold">{count}</span>{' '}
                  pulls moches prêts pour le tirage !
                </>
              ) : (
                <>
                  Encore{' '}
                  <span className="font-bold text-gold">{remaining}</span>{' '}
                  proche{remaining > 1 ? 's' : ''} minimum
                </>
              )}
            </p>
          </div>

          <motion.button
            type="button"
            disabled={!canStart}
            onClick={onLaunchDraw}
            whileHover={canStart ? { y: -1 } : undefined}
            whileTap={canStart ? { scale: 0.98 } : undefined}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gold px-5 text-base font-bold text-pine transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-pine ${
              canStart
                ? 'cursor-pointer opacity-100 hover:brightness-105'
                : 'cursor-not-allowed opacity-35'
            }`}
          >
            <span>Secouer la hotte</span>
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
