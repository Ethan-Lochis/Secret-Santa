import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'

const REEL_SYMBOLS = ['♠', '✦', '♦']

/**
 * Parcours de révélation individuel anti-spoiler « Casino Clandestin » :
 * 1. Passage sous la table : demande au joueur de prendre l'appareil à l'abri des regards.
 * 2. Carte de tarot / poker en 3D avec reflet métallique doré piloté par GSAP au mouvement/hover.
 * 3. Retournement 3D (rotateY 180°) + 3 symboles mécaniques GSAP à rebond + prénom du destinataire.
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

  const isRevealed = cardState === 'revealed'
  const isBusy = cardState === 'flipping' || cardState === 'closing'

  // Reflet d'ambiance discret en boucle tant que la carte est affichée
  useEffect(() => {
    if (step !== 'card') return undefined

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (backSheenRef.current) {
        gsap.fromTo(
          backSheenRef.current,
          { xPercent: -35, yPercent: -25, opacity: 0.25 },
          {
            xPercent: 35,
            yPercent: 25,
            opacity: 0.48,
            duration: 3.6,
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
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })

    const activeSheen = isRevealed ? frontSheenRef.current : backSheenRef.current
    if (activeSheen) {
      gsap.to(activeSheen, {
        xPercent: (relX - 0.5) * 90,
        yPercent: (relY - 0.5) * 90,
        opacity: 0.72,
        duration: 0.3,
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
        opacity: 0.3,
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

  // Retournement 3D dramatique + arrêt séquencé des 3 symboles mécaniques GSAP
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
        { rotateX: 0, rotateY: 0, duration: 0.2, ease: 'power2.out' },
        0
      )
    }

    // Soulèvement + rotation 3D 180°
    tl.to(
      flipRef.current,
      {
        y: -14,
        scale: 1.04,
        duration: 0.32,
        ease: 'power2.out',
      },
      0
    )
      .to(
        flipRef.current,
        {
          rotateY: 180,
          duration: 0.78,
          ease: 'power3.inOut',
        },
        0.08
      )
      .to(
        flipRef.current,
        {
          y: 0,
          scale: 1,
          duration: 0.36,
          ease: 'back.out(1.6)',
        },
        0.58
      )

    // Arrêt mécanique un par un des 3 symboles de casino (effet rouleaux)
    if (reelsRef.current) {
      const reels = reelsRef.current.querySelectorAll('[data-reel]')
      tl.fromTo(
        reels,
        { y: -26, opacity: 0, scale: 0.6 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.42,
          stagger: 0.14,
          ease: 'back.out(2.4)',
        },
        0.72
      )
    }

    // Apparition dramatique du prénom du destinataire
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
        0.92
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
            className="bg-baize-card shadow-speakeasy-lg rounded-card-lg border border-brass-line-strong p-3 sm:p-4"
          >
            <div className="rounded-card border border-brass-line p-6 text-center sm:p-9">
              <div className="bg-velvet-gradient shadow-speakeasy mx-auto mb-5 grid size-16 place-items-center rounded-2xl border border-champagne/50 text-champagne">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="size-8"
                >
                  <rect x="6" y="2" width="12" height="20" rx="3" />
                  <path d="M10 18h4" />
                </svg>
              </div>

              <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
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
                table, puis valide ton identité pour tirer ta carte secrète.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 2 }}
                  onClick={handleConfirmIdentity}
                  className="bg-velvet-gradient shadow-velvet-cta active:shadow-velvet-cta-pressed inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-champagne/45 px-6 py-3.5 text-base font-bold text-ivory transition-colors hover:border-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-baize"
                >
                  <span>Je suis {giver} — Tirer ma carte</span>
                </motion.button>

                <button
                  type="button"
                  onClick={onCancel}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-ivory-muted transition-colors hover:bg-night/50 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-baize"
                >
                  Ce n&apos;est pas moi · Retour à la table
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
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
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

            {/* Scène 3D interactive de la carte de tarot / poker */}
            <div
              className="perspective-card mt-7 w-full max-w-xs sm:max-w-sm"
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <div ref={tiltRef} className="preserve-3d w-full">
                <div
                  ref={flipRef}
                  className="preserve-3d relative aspect-2/3 w-full"
                >
                  {/* FACE CACHÉE — Dos de carte velours bordeaux & laiton Art Déco */}
                  <button
                    type="button"
                    disabled={cardState !== 'facedown'}
                    aria-hidden={isRevealed}
                    tabIndex={cardState === 'facedown' ? 0 : -1}
                    onClick={handleFlipCard}
                    aria-label={`Retourner la carte secrète de ${giver}`}
                    className={`backface-hidden bg-tarot-back shadow-speakeasy-lg absolute inset-0 flex w-full flex-col overflow-hidden rounded-card-lg border-2 border-champagne/60 p-3.5 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-night ${
                      cardState === 'facedown'
                        ? 'cursor-pointer hover:border-champagne'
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
                      className="bg-card-sheen pointer-events-none absolute -inset-16 opacity-30 mix-blend-screen"
                    />

                    {/* Double cadre intérieur laiton */}
                    <div className="relative z-10 flex size-full flex-col items-center justify-between rounded-card border border-champagne/45 bg-velvet-deep/45 p-5">
                      {/* Coins supérieurs */}
                      <div className="flex w-full items-center justify-between font-serif-display text-lg text-champagne">
                        <span>♠</span>
                        <span className="text-xs font-semibold uppercase tracking-eyebrow-wide text-champagne/80">
                          Pôle Nord
                        </span>
                        <span>♦</span>
                      </div>

                      {/* Médaillon central */}
                      <div className="flex flex-col items-center">
                        <div className="grid size-24 place-items-center rounded-full border-2 border-champagne/65 bg-velvet-dark/80 shadow-speakeasy sm:size-28">
                          <div className="grid size-19 place-items-center rounded-full border border-champagne/40 sm:size-22">
                            <span className="font-serif-display text-glow-gold text-3xl font-black italic text-champagne sm:text-4xl">
                              S·S
                            </span>
                          </div>
                        </div>

                        <p className="font-serif-display mt-5 text-xl font-bold italic text-ivory">
                          Carte scellée
                        </p>
                        <p className="mt-1.5 text-xs font-semibold uppercase tracking-eyebrow text-champagne/85">
                          Cliquer pour retourner
                        </p>
                      </div>

                      {/* Coins inférieurs */}
                      <div className="flex w-full items-center justify-between font-serif-display text-lg text-champagne">
                        <span>♣</span>
                        <span className="text-xs font-semibold uppercase tracking-eyebrow-wide text-champagne/80">
                          Confidentiel
                        </span>
                        <span>♥</span>
                      </div>
                    </div>
                  </button>

                  {/* FACE RÉVÉLÉE — Recto vert billard profond & or champagne */}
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

                    <div className="relative z-10 flex size-full flex-col items-center justify-between rounded-card border border-brass-line-strong bg-night/55 p-5 sm:p-6">
                      {/* En-tête de carte */}
                      <div className="flex w-full items-center justify-between text-champagne">
                        <span className="font-serif-display text-lg font-bold">
                          ✦
                        </span>
                        <span className="text-xs font-bold uppercase tracking-eyebrow-wide text-champagne/85">
                          Tirage officiel
                        </span>
                        <span className="font-serif-display text-lg font-bold">
                          ✦
                        </span>
                      </div>

                      {/* Zone centrale : 3 symboles mécaniques GSAP + Destinataire */}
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
                              className={`font-serif-display grid size-10 place-items-center rounded-xl border border-brass-line-strong bg-velvet-dark text-lg font-bold shadow-speakeasy ${
                                idx === 1 ? 'text-champagne' : 'text-neon-ruby'
                              }`}
                            >
                              {symbol}
                            </span>
                          ))}
                        </div>

                        <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-ivory-muted">
                          Tu offres un cadeau à
                        </p>

                        <p
                          ref={receiverRef}
                          aria-live="polite"
                          className="font-serif-display text-glow-gold mt-3 max-w-full break-words text-4xl font-black italic leading-tight tracking-hero text-champagne sm:text-5xl"
                        >
                          {receiver}
                        </p>

                        <div
                          aria-hidden="true"
                          className="my-4 h-px w-20 bg-brass-line-strong"
                        />

                        <p className="max-w-xs text-sm leading-relaxed text-ivory-muted">
                          Garde ce nom secret jusqu&apos;à l&apos;échange des
                          cadeaux.
                        </p>
                      </div>

                      {/* Pied de carte */}
                      <div className="flex w-full items-center justify-between text-xs font-semibold uppercase tracking-eyebrow text-ivory-dim">
                        <span>♠</span>
                        <span>Pour {giver}</span>
                        <span>♠</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions sous la carte */}
            <div className="mt-7 w-full max-w-sm">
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
                      className="bg-velvet-gradient shadow-velvet-cta active:shadow-velvet-cta-pressed inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-champagne/45 px-6 py-3.5 text-base font-bold text-ivory transition-colors hover:border-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                    >
                      <span>J&apos;ai mémorisé · Cacher et passer</span>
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
