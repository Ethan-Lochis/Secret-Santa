import { useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'

const REEL_SYMBOLS = ['♠', '♥', '♦']

// Éclats d'enseignes projetés par Motion lors de la révélation (sans sparkles génériques)
const BURST_PARTICLES = [
  { id: 0, symbol: '♠', x: -124, y: -110, rot: -38, tone: 'gold' },
  { id: 1, symbol: '♦', x: 128, y: -104, rot: 34, tone: 'crimson' },
  { id: 2, symbol: '♣', x: -150, y: -18, rot: -55, tone: 'gold' },
  { id: 3, symbol: '♥', x: 152, y: -14, rot: 52, tone: 'crimson' },
  { id: 4, symbol: '♦', x: -116, y: 102, rot: -30, tone: 'crimson' },
  { id: 5, symbol: '♠', x: 120, y: 106, rot: 42, tone: 'gold' },
  { id: 6, symbol: '♥', x: -54, y: -148, rot: -22, tone: 'crimson' },
  { id: 7, symbol: '♣', x: 58, y: -144, rot: 26, tone: 'gold' },
]

/**
 * Parcours de révélation individuel anti-spoiler « Salon Privé » :
 * 1. Passage sous la table : confirmation d'identité à l'abri des regards.
 * 2. Carte 3D avec reflet métallique doré piloté par Motion au mouvement/hover.
 * 3. Retournement 3D (rotateY 180°) + 3 enseignes mécaniques Motion + prénom en feuille d'or.
 * 4. Retournement face cachée avant de passer l'appareil au joueur suivant.
 */
export default function CardReveal({ giver, receiver, onCancel, onComplete }) {
  const [step, setStep] = useState('handoff') // 'handoff' | 'card'
  const [cardState, setCardState] = useState('facedown') // 'facedown' | 'flipping' | 'revealed' | 'closing'

  const shouldReduceMotion = useReducedMotion()

  const tiltX = useSpring(0, { stiffness: 220, damping: 24 })
  const tiltY = useSpring(0, { stiffness: 220, damping: 24 })
  const sheenX = useSpring(0, { stiffness: 220, damping: 24 })
  const sheenY = useSpring(0, { stiffness: 220, damping: 24 })
  const sheenOpacity = useSpring(0.22, { stiffness: 220, damping: 24 })

  const sheenXPercent = useTransform(sheenX, (v) => `${v}%`)
  const sheenYPercent = useTransform(sheenY, (v) => `${v}%`)

  const isRevealed = cardState === 'revealed'
  const isBusy = cardState === 'flipping' || cardState === 'closing'
  const showFaceContent = cardState === 'flipping' || cardState === 'revealed'

  // Effet de tilt 3D et de reflet métallique doré au survol / mouvement du pointeur
  function handlePointerMove(event) {
    if (shouldReduceMotion || isBusy) return

    const rect = event.currentTarget.getBoundingClientRect()
    const relX = (event.clientX - rect.left) / rect.width
    const relY = (event.clientY - rect.top) / rect.height

    tiltY.set((relX - 0.5) * 18)
    tiltX.set((0.5 - relY) * 16)
    sheenX.set((relX - 0.5) * 90)
    sheenY.set((relY - 0.5) * 90)
    sheenOpacity.set(0.65)
  }

  function handlePointerLeave() {
    tiltX.set(0)
    tiltY.set(0)
    sheenX.set(0)
    sheenY.set(0)
    sheenOpacity.set(0.22)
  }

  function handleConfirmIdentity() {
    setCardState('facedown')
    setStep('card')
  }

  // Retournement 3D dramatique + arrêt séquencé des 3 enseignes + éclats discrets
  function handleFlipCard() {
    if (cardState !== 'facedown') return

    if (shouldReduceMotion) {
      setCardState('revealed')
      return
    }

    tiltX.set(0)
    tiltY.set(0)
    setCardState('flipping')
  }

  // Referme la carte face cachée avant de passer l'appareil au suivant
  function handleHideAndContinue() {
    if (isBusy) return

    if (shouldReduceMotion) {
      onComplete()
      return
    }

    setCardState('closing')
  }

  function handleFlipAnimationComplete() {
    if (cardState === 'flipping') {
      setCardState('revealed')
    } else if (cardState === 'closing') {
      onComplete()
    }
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <AnimatePresence mode="wait">
        {step === 'handoff' && (
          <motion.div
            key="handoff"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-baize-card shadow-speakeasy-lg rounded-card-lg border border-champagne/45 p-3 sm:p-4"
          >
            <div className="rounded-card border border-brass-line bg-night/40 p-6 text-center sm:p-9">
              {/* Emblème carte scellée */}
              <div className="bg-velvet-gradient chip-ring mx-auto mb-5 grid size-16 place-items-center rounded-full border border-champagne/60 font-serif-display text-2xl text-champagne-bright">
                ♠
              </div>

              <p className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
                Passage sous la table
              </p>

              <h1
                id="reveal-step-title"
                className="font-serif-display mt-2.5 text-3xl font-black tracking-hero text-ivory sm:text-4xl"
              >
                Passez l&apos;appareil à{' '}
                <span className="italic text-champagne">{giver}</span>
              </h1>

              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ivory-muted">
                Assure-toi qu&apos;aucun regard indiscret ne rôde autour de la
                table, puis confirme ton identité pour retourner ta carte.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 2 }}
                  onClick={handleConfirmIdentity}
                  className="bg-velvet-gradient shadow-velvet-cta active:shadow-velvet-cta-pressed inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-champagne/60 px-6 py-3.5 text-base font-bold text-ivory transition-colors hover:border-champagne-bright focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-baize"
                >
                  <span>Je suis {giver}, tirer ma carte</span>
                </motion.button>

                <button
                  type="button"
                  onClick={onCancel}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-ivory-muted transition-colors hover:bg-night/60 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-baize"
                >
                  Ce n&apos;est pas moi, retour à la table
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'card' && (
          <motion.div
            key="card"
            initial={{ opacity: 0, scale: 0.94, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -14 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <p className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
              Carte secrète de {giver}
            </p>
            <h1
              id="reveal-step-title"
              className="font-serif-display mt-2 text-center text-2xl font-bold text-ivory sm:text-3xl"
            >
              {isRevealed
                ? 'Votre destinataire est révélé'
                : 'Touchez la carte pour la retourner'}
            </h1>

            {/* Scène 3D interactive de la carte */}
            <div
              className="perspective-card relative mt-7 w-full max-w-xs sm:max-w-sm"
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              {/* Éclats d'enseignes pilotés par Motion */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-visible"
              >
                {showFaceContent &&
                  !shouldReduceMotion &&
                  BURST_PARTICLES.map((particle, idx) => (
                    <motion.span
                      key={particle.id}
                      initial={{ x: 0, y: 0, scale: 0.3, rotate: 0, opacity: 0 }}
                      animate={{
                        x: [0, particle.x, particle.x],
                        y: [0, particle.y, particle.y + 18],
                        scale: [0.3, 1, 0.45],
                        rotate: [0, particle.rot, particle.rot],
                        opacity: [0, 0.9, 0],
                      }}
                      transition={{
                        duration: 1.05,
                        delay: 0.62 + idx * 0.018,
                        times: [0, 0.48, 1],
                        ease: 'easeOut',
                      }}
                      className={`font-serif-display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-base font-bold ${
                        particle.tone === 'crimson'
                          ? 'text-crimson-alert'
                          : 'text-champagne-bright'
                      }`}
                    >
                      {particle.symbol}
                    </motion.span>
                  ))}
              </div>

              <motion.div
                style={{ rotateX: tiltX, rotateY: tiltY }}
                className="preserve-3d relative z-10 w-full"
              >
                <motion.div
                  initial={{ rotateY: 0, y: 0, scale: 1 }}
                  animate={
                    cardState === 'closing'
                      ? { rotateY: 0, scale: 0.96, y: 0 }
                      : showFaceContent
                        ? {
                            rotateY: 180,
                            y: shouldReduceMotion ? 0 : [0, -16, 0],
                            scale: shouldReduceMotion ? 1 : [1, 1.045, 1],
                          }
                        : { rotateY: 0, y: 0, scale: 1 }
                  }
                  transition={
                    cardState === 'closing'
                      ? { duration: 0.42, ease: [0.45, 0, 0.55, 1] }
                      : {
                          rotateY: {
                            duration: shouldReduceMotion ? 0 : 0.8,
                            ease: [0.65, 0, 0.35, 1],
                          },
                          y: {
                            duration: 0.8,
                            times: [0, 0.4, 1],
                            ease: 'easeInOut',
                          },
                          scale: {
                            duration: 0.8,
                            times: [0, 0.4, 1],
                            ease: 'easeInOut',
                          },
                        }
                  }
                  onAnimationComplete={handleFlipAnimationComplete}
                  className="preserve-3d relative aspect-2/3 w-full"
                >
                  {/* FACE CACHÉE — Dos de carte velours bordeaux & laiton */}
                  <button
                    type="button"
                    disabled={cardState !== 'facedown'}
                    aria-hidden={isRevealed}
                    tabIndex={cardState === 'facedown' ? 0 : -1}
                    onClick={handleFlipCard}
                    aria-label={`Retourner la carte secrète de ${giver}`}
                    className={`backface-hidden bg-tarot-back shadow-speakeasy-lg absolute inset-0 flex w-full flex-col overflow-hidden rounded-card-lg border-2 border-champagne/65 p-3.5 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-night ${
                      cardState === 'facedown'
                        ? 'cursor-pointer hover:border-champagne-bright'
                        : 'pointer-events-none'
                    }`}
                  >
                    {/* Motif losanges Art Déco */}
                    <div
                      aria-hidden="true"
                      className="bg-artdeco-grid pointer-events-none absolute inset-0 opacity-55"
                    />

                    {/* Reflet métallique or champagne piloté par Motion */}
                    <motion.div
                      style={{
                        x: sheenXPercent,
                        y: sheenYPercent,
                        opacity: sheenOpacity,
                      }}
                      aria-hidden="true"
                      className="bg-card-sheen pointer-events-none absolute -inset-16 mix-blend-screen"
                    />

                    {/* Double cadre intérieur laiton */}
                    <div className="relative z-10 flex size-full flex-col items-center justify-between rounded-card border border-champagne/45 bg-velvet-deep/45 p-5">
                      {/* Coins supérieurs */}
                      <div className="flex w-full items-center justify-between font-serif-display text-lg text-champagne">
                        <span>♠</span>
                        <span className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-champagne/80">
                          Salon Privé
                        </span>
                        <span className="text-crimson-alert">♦</span>
                      </div>

                      {/* Médaillon central gravé (immobile et solennel) */}
                      <div className="flex flex-col items-center">
                        <div className="bg-velvet-dark/90 shadow-speakeasy grid size-24 place-items-center rounded-full border-2 border-champagne/70 sm:size-28">
                          <div className="grid size-19 place-items-center rounded-full border border-champagne/35 sm:size-22">
                            <span className="font-serif-display text-3xl font-black italic text-champagne-bright sm:text-4xl">
                              S·S
                            </span>
                          </div>
                        </div>

                        <p className="font-serif-display mt-5 text-xl font-bold italic text-ivory">
                          Carte scellée
                        </p>
                        <p className="font-engraved mt-1.5 text-xs font-semibold uppercase tracking-eyebrow text-champagne/80">
                          Cliquer pour retourner
                        </p>
                      </div>

                      {/* Coins inférieurs */}
                      <div className="flex w-full items-center justify-between font-serif-display text-lg text-champagne">
                        <span>♣</span>
                        <span className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-champagne/80">
                          Confidentiel
                        </span>
                        <span className="text-crimson-alert">♥</span>
                      </div>
                    </div>
                  </button>

                  {/* FACE RÉVÉLÉE — Recto vert billard & feuille d'or */}
                  <div
                    aria-hidden={!isRevealed}
                    className="backface-hidden rotate-y-180 bg-baize-card shadow-speakeasy-lg absolute inset-0 flex flex-col overflow-hidden rounded-card-lg border-2 border-champagne p-3.5 text-center"
                  >
                    {/* Reflet métallique recto piloté par Motion */}
                    <motion.div
                      style={{
                        x: sheenXPercent,
                        y: sheenYPercent,
                        opacity: sheenOpacity,
                      }}
                      aria-hidden="true"
                      className="bg-card-sheen pointer-events-none absolute -inset-16 mix-blend-screen"
                    />

                    <div className="relative z-10 flex size-full flex-col items-center justify-between rounded-card border border-champagne/45 bg-night/55 p-5 sm:p-6">
                      {/* En-tête de carte */}
                      <div className="flex w-full items-center justify-between text-champagne">
                        <span className="font-serif-display text-base font-bold">
                          ♠
                        </span>
                        <span className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
                          Tirage officiel
                        </span>
                        <span className="font-serif-display text-base font-bold text-crimson-alert">
                          ♦
                        </span>
                      </div>

                      {/* Zone centrale : 3 enseignes mécaniques + Destinataire (point focal or) */}
                      <div className="my-auto flex w-full flex-col items-center py-4">
                        <div
                          aria-hidden="true"
                          className="mb-5 flex items-center gap-2.5"
                        >
                          {REEL_SYMBOLS.map((symbol, idx) => (
                            <motion.span
                              key={symbol}
                              initial={
                                shouldReduceMotion
                                  ? { y: 0, opacity: 1, scale: 1 }
                                  : { y: -24, opacity: 0, scale: 0.65 }
                              }
                              animate={
                                showFaceContent
                                  ? { y: 0, opacity: 1, scale: 1 }
                                  : { y: -24, opacity: 0, scale: 0.65 }
                              }
                              transition={{
                                duration: 0.4,
                                delay: shouldReduceMotion ? 0 : 0.72 + idx * 0.12,
                                ease: [0.34, 1.56, 0.64, 1],
                              }}
                              className={`font-serif-display bg-velvet-gradient shadow-speakeasy grid size-10 place-items-center rounded-xl border border-champagne/55 text-lg font-bold ${
                                idx === 0
                                  ? 'text-champagne-bright'
                                  : 'text-crimson-alert'
                              }`}
                            >
                              {symbol}
                            </motion.span>
                          ))}
                        </div>

                        <p className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-ivory-muted">
                          Tu offres un cadeau à
                        </p>

                        <motion.p
                          initial={
                            shouldReduceMotion
                              ? { y: 0, opacity: 1, scale: 1 }
                              : { y: 14, opacity: 0, scale: 0.9 }
                          }
                          animate={
                            showFaceContent
                              ? { y: 0, opacity: 1, scale: 1 }
                              : { y: 14, opacity: 0, scale: 0.9 }
                          }
                          transition={{
                            duration: 0.48,
                            delay: shouldReduceMotion ? 0 : 0.9,
                            ease: [0.34, 1.56, 0.64, 1],
                          }}
                          aria-live="polite"
                          className="font-serif-display text-gold-foil mt-3 max-w-full break-words text-4xl font-black italic leading-tight tracking-hero sm:text-5xl"
                        >
                          {receiver}
                        </motion.p>

                        <div
                          aria-hidden="true"
                          className="bg-brass-divider my-4 h-px w-24 opacity-70"
                        />

                        <p className="max-w-xs text-sm leading-relaxed text-ivory-muted">
                          Garde ce nom secret jusqu&apos;à l&apos;échange des
                          cadeaux.
                        </p>
                      </div>

                      {/* Pied de carte */}
                      <div className="font-engraved flex w-full items-center justify-between text-xs font-semibold uppercase tracking-eyebrow text-ivory-dim">
                        <span>♣</span>
                        <span>Pour {giver}</span>
                        <span>♥</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Actions sous la carte */}
            <div className="mt-8 w-full max-w-sm">
              <AnimatePresence mode="wait">
                {cardState === 'facedown' && (
                  <motion.div
                    key="flip-action"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 2 }}
                      onClick={handleFlipCard}
                      className="bg-brass-gradient shadow-brass-pill inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-bold text-night transition-all hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                    >
                      <span>Retourner la carte</span>
                    </motion.button>
                  </motion.div>
                )}

                {isRevealed && (
                  <motion.div
                    key="complete-action"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 2 }}
                      onClick={handleHideAndContinue}
                      className="bg-velvet-gradient shadow-velvet-cta active:shadow-velvet-cta-pressed inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-champagne/60 px-6 py-3.5 text-base font-bold text-ivory transition-colors hover:border-champagne-bright focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                    >
                      <span>Cacher ma carte et passer</span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
