import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'

const REEL_SYMBOLS = ['♠', '♥', '♦']

// Éclats d'enseignes projetés par GSAP lors de la révélation (sans sparkles génériques)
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
 * 2. Carte 3D avec reflet métallique doré piloté par GSAP au mouvement/hover.
 * 3. Retournement 3D (rotateY 180°) + 3 enseignes mécaniques GSAP + prénom en feuille d'or.
 * 4. Retournement face cachée avant de passer l'appareil au joueur suivant.
 */
export default function CardReveal({ giver, receiver, onCancel, onComplete }) {
  const [step, setStep] = useState('handoff') // 'handoff' | 'card'
  const [cardState, setCardState] = useState('facedown') // 'facedown' | 'flipping' | 'revealed' | 'closing'

  const tiltRef = useRef(null)
  const flipRef = useRef(null)
  const backSheenRef = useRef(null)
  const frontSheenRef = useRef(null)
  const reelsRef = useRef(null)
  const receiverRef = useRef(null)
  const burstRef = useRef(null)

  const isRevealed = cardState === 'revealed'
  const isBusy = cardState === 'flipping' || cardState === 'closing'

  // Reflet d'ambiance discret sur le dos de carte
  useEffect(() => {
    if (step !== 'card') return undefined

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (backSheenRef.current) {
        gsap.fromTo(
          backSheenRef.current,
          { xPercent: -30, yPercent: -20, opacity: 0.2 },
          {
            xPercent: 30,
            yPercent: 20,
            opacity: 0.42,
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        )
      }
    })

    return () => mm.revert()
  }, [step])

  // Effet de tilt 3D et de reflet métallique doré au survol / mouvement du pointeur
  function handlePointerMove(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!tiltRef.current || isBusy) return

    const rect = event.currentTarget.getBoundingClientRect()
    const relX = (event.clientX - rect.left) / rect.width
    const relY = (event.clientY - rect.top) / rect.height

    const rotateY = (relX - 0.5) * 18
    const rotateX = (0.5 - relY) * 16

    gsap.to(tiltRef.current, {
      rotateX,
      rotateY,
      duration: 0.32,
      ease: 'power2.out',
      overwrite: 'auto',
    })

    const activeSheen = isRevealed ? frontSheenRef.current : backSheenRef.current
    if (activeSheen) {
      gsap.to(activeSheen, {
        xPercent: (relX - 0.5) * 90,
        yPercent: (relY - 0.5) * 90,
        opacity: 0.65,
        duration: 0.28,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }

  function handlePointerLeave() {
    if (tiltRef.current) {
      gsap.to(tiltRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    const activeSheen = isRevealed ? frontSheenRef.current : backSheenRef.current
    if (activeSheen) {
      gsap.to(activeSheen, {
        xPercent: 0,
        yPercent: 0,
        opacity: 0.22,
        duration: 0.5,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }

  function handleConfirmIdentity() {
    setCardState('facedown')
    setStep('card')
  }

  // Retournement 3D dramatique + arrêt séquencé des 3 enseignes + éclats discrets
  function handleFlipCard() {
    if (cardState !== 'facedown') return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReduced || !flipRef.current) {
      if (flipRef.current) {
        gsap.set(flipRef.current, { rotateY: 180 })
      }
      setCardState('revealed')
      return
    }

    setCardState('flipping')

    const tl = gsap.timeline({
      onComplete: () => setCardState('revealed'),
    })

    // Remise à plat du tilt avant le retournement
    if (tiltRef.current) {
      tl.to(
        tiltRef.current,
        { rotateX: 0, rotateY: 0, duration: 0.18, ease: 'power2.out' },
        0
      )
    }

    // Soulèvement + rotation 3D 180°
    tl.to(
      flipRef.current,
      {
        y: -16,
        scale: 1.045,
        duration: 0.32,
        ease: 'power2.out',
      },
      0
    )
      .to(
        flipRef.current,
        {
          rotateY: 180,
          duration: 0.8,
          ease: 'power3.inOut',
        },
        0.08
      )
      .to(
        flipRef.current,
        {
          y: 0,
          scale: 1,
          duration: 0.38,
          ease: 'back.out(1.6)',
        },
        0.58
      )

    // Éclats d'enseignes mesurés lors de la révélation
    if (burstRef.current) {
      const particles = burstRef.current.querySelectorAll('[data-particle]')
      particles.forEach((node, idx) => {
        const cfg = BURST_PARTICLES[idx]
        if (!cfg) return
        tl.fromTo(
          node,
          { x: 0, y: 0, scale: 0.3, rotation: 0, opacity: 0 },
          {
            x: cfg.x,
            y: cfg.y,
            scale: 1,
            rotation: cfg.rot,
            opacity: 0.9,
            duration: 0.5,
            ease: 'power3.out',
          },
          0.62 + idx * 0.018
        ).to(
          node,
          {
            y: cfg.y + 18,
            scale: 0.45,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.in',
          },
          1.08 + idx * 0.018
        )
      })
    }

    // Arrêt mécanique un par un des 3 enseignes
    if (reelsRef.current) {
      const reels = reelsRef.current.querySelectorAll('[data-reel]')
      tl.fromTo(
        reels,
        { y: -24, opacity: 0, scale: 0.65 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.12,
          ease: 'back.out(2.2)',
        },
        0.72
      )
    }

    // Apparition dramatique du prénom du destinataire en feuille d'or
    if (receiverRef.current) {
      tl.fromTo(
        receiverRef.current,
        { y: 14, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.48,
          ease: 'back.out(1.7)',
        },
        0.9
      )
    }
  }

  // Referme la carte face cachée avant de passer l'appareil au suivant
  function handleHideAndContinue() {
    if (isBusy) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReduced || !flipRef.current) {
      onComplete()
      return
    }

    setCardState('closing')
    gsap.to(flipRef.current, {
      rotateY: 0,
      scale: 0.96,
      duration: 0.42,
      ease: 'power2.inOut',
      onComplete: () => onComplete(),
    })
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
              {/* Éclats d'enseignes pilotés par GSAP */}
              <div
                ref={burstRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-visible"
              >
                {BURST_PARTICLES.map((particle) => (
                  <span
                    key={particle.id}
                    data-particle
                    className={`font-serif-display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-base font-bold opacity-0 ${
                      particle.tone === 'crimson'
                        ? 'text-crimson-alert'
                        : 'text-champagne-bright'
                    }`}
                  >
                    {particle.symbol}
                  </span>
                ))}
              </div>

              <div ref={tiltRef} className="preserve-3d relative z-10 w-full">
                <div
                  ref={flipRef}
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

                    {/* Reflet métallique or champagne piloté par GSAP */}
                    <div
                      ref={backSheenRef}
                      aria-hidden="true"
                      className="bg-card-sheen pointer-events-none absolute -inset-16 opacity-25 mix-blend-screen"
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
                    {/* Reflet métallique recto piloté par GSAP */}
                    <div
                      ref={frontSheenRef}
                      aria-hidden="true"
                      className="bg-card-sheen pointer-events-none absolute -inset-16 opacity-25 mix-blend-screen"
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
                          ref={reelsRef}
                          aria-hidden="true"
                          className="mb-5 flex items-center gap-2.5"
                        >
                          {REEL_SYMBOLS.map((symbol, idx) => (
                            <span
                              key={symbol}
                              data-reel
                              className={`font-serif-display bg-velvet-gradient shadow-speakeasy grid size-10 place-items-center rounded-xl border border-champagne/55 text-lg font-bold ${
                                idx === 0
                                  ? 'text-champagne-bright'
                                  : 'text-crimson-alert'
                              }`}
                            >
                              {symbol}
                            </span>
                          ))}
                        </div>

                        <p className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-ivory-muted">
                          Tu offres un cadeau à
                        </p>

                        <p
                          ref={receiverRef}
                          aria-live="polite"
                          className="font-serif-display text-gold-foil mt-3 max-w-full break-words text-4xl font-black italic leading-tight tracking-hero sm:text-5xl"
                        >
                          {receiver}
                        </p>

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
                </div>
              </div>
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
