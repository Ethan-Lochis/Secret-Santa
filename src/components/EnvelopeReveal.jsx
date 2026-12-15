import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const FAMILY_PUNCHLINES = [
  'Promis, évite les chaussettes… ou assume-les à fond\u00A0!',
  'Chut\u00A0! Ne lâche rien, même sous la torture de la bûche.',
  'Cadeau 100\u00A0% validé par le comité du pull moche.',
  'Garde le secret jusqu’au déballage sous le sapin\u00A0!',
]

const BURST_PARTICLES = [
  { id: 0, angle: -155, dist: 64, colorClass: 'text-gold', sizeClass: 'size-4' },
  { id: 1, angle: -115, dist: 78, colorClass: 'text-cranberry', sizeClass: 'size-3.5' },
  { id: 2, angle: -65, dist: 80, colorClass: 'text-gold', sizeClass: 'size-5' },
  { id: 3, angle: -25, dist: 66, colorClass: 'text-pine', sizeClass: 'size-3.5' },
  { id: 4, angle: 20, dist: 58, colorClass: 'text-cranberry', sizeClass: 'size-4' },
  { id: 5, angle: 160, dist: 58, colorClass: 'text-pine', sizeClass: 'size-4' },
  { id: 6, angle: -90, dist: 90, colorClass: 'text-cranberry', sizeClass: 'size-4.5' },
  { id: 7, angle: -135, dist: 52, colorClass: 'text-pine', sizeClass: 'size-3' },
]

function getPunchline(name) {
  let sum = 0
  for (let i = 0; i < name.length; i += 1) {
    sum += name.charCodeAt(i)
  }
  return FAMILY_PUNCHLINES[sum % FAMILY_PUNCHLINES.length]
}

/**
 * Parcours de révélation individuel anti-spoiler (Pass & Play) :
 * 1. Demande à la personne de prendre le téléphone et de valider son identité.
 * 2. Fait apparaître une enveloppe 3D scellée à la cire dorée : le cachet se brise,
 *    le rabat pivote naturellement vers le haut (doublure visible) puis la carte glisse
 *    hors de la poche en un seul mouvement fluide.
 * 3. Permet de refermer/masquer le résultat avant de passer l'appareil au suivant.
 */
export default function EnvelopeReveal({ giver, receiver, onCancel, onComplete }) {
  const [step, setStep] = useState('handoff') // 'handoff' | 'envelope'
  const [envelopePhase, setEnvelopePhase] = useState('sealed') // 'sealed' | 'unsealing' | 'opening' | 'revealed'

  const shouldReduceMotion = useReducedMotion()
  const timersRef = useRef([])

  const clearPhaseTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  const runOpenSequence = useCallback(
    (initialDelay = 520) => {
      clearPhaseTimers()

      const unsealTimer = window.setTimeout(() => {
        setEnvelopePhase('unsealing')
      }, initialDelay)

      const openTimer = window.setTimeout(() => {
        setEnvelopePhase('opening')
      }, initialDelay + 220)

      const revealTimer = window.setTimeout(() => {
        setEnvelopePhase('revealed')
      }, initialDelay + 620)

      timersRef.current = [unsealTimer, openTimer, revealTimer]
    },
    [clearPhaseTimers]
  )

  useEffect(() => {
    if (step !== 'envelope') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    runOpenSequence(520)

    return () => {
      clearPhaseTimers()
    }
  }, [step, runOpenSequence, clearPhaseTimers])

  function handleConfirmIdentity() {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    setEnvelopePhase(prefersReduced ? 'revealed' : 'sealed')
    setStep('envelope')
  }

  function handleTapSeal() {
    if (envelopePhase !== 'sealed') return
    runOpenSequence(0)
  }

  const isSealBroken = envelopePhase !== 'sealed'
  const isFlapOpen = envelopePhase === 'opening' || envelopePhase === 'revealed'
  const isCardOut = envelopePhase === 'revealed'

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
            className="patch-stitched-dark overflow-hidden rounded-card-lg border-2 border-pine bg-surface shadow-card-sand-lg"
          >
            <div
              aria-hidden="true"
              className="bg-knit-band h-3.5 w-full border-b-2 border-pine"
            />
            <div className="p-6 text-center sm:p-10">
            <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl border-2 border-pine bg-gold-tint text-pine">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-8"
              >
                <rect x="6" y="2" width="12" height="20" rx="3" />
                <path d="M10 18h4" />
              </svg>
            </div>

            <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-cranberry">
              Alerte anti-curieux
            </p>

            <h1
              id="reveal-step-title"
              className="font-display-wonk mt-2 text-3xl font-bold tracking-hero text-pine sm:text-4xl"
            >
              Passez le téléphone à{' '}
              <span className="text-cranberry">{giver}</span>
            </h1>

            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-pine/80">
              Vérifie que personne ne lorgne par-dessus ton épaule, puis ouvre
              ton enveloppe pour découvrir à qui tu offres un cadeau.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2 }}
                onClick={handleConfirmIdentity}
                className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-pine bg-cranberry px-6 py-3.5 text-base font-bold text-surface shadow-cta transition-colors hover:bg-cranberry-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span>C&apos;est moi ({giver}), j&apos;ouvre mon enveloppe !</span>
              </motion.button>

              <button
                type="button"
                onClick={onCancel}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-bold text-pine/75 transition-colors hover:bg-pine-tint hover:text-pine focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                Oups, mauvais pull · Retour à la liste
              </button>
            </div>
            </div>
          </motion.div>
        )}

        {step === 'envelope' && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -14 }}
            transition={{
              duration: 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-center"
          >
            <h1
              id="reveal-step-title"
              className="mb-4 text-xs font-bold uppercase tracking-eyebrow-wide text-cranberry"
            >
              Paquet secret de {giver}
            </h1>

            {/* Scène enveloppe 3D */}
            <motion.div
              animate={{
                y: isCardOut ? 28 : envelopePhase === 'unsealing' ? 3 : 0,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="perspective-envelope relative mt-44 w-full max-w-md sm:mt-48"
            >
              <div className="relative mx-auto h-52 w-full sm:h-56">
                {/* Dos intérieur de l'enveloppe */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-0 rounded-b-card border-2 border-pine bg-cream-deep shadow-card-sand-lg"
                />

                {/* Rabat supérieur articulé en 3D : pivote vers le haut autour du bord supérieur */}
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateX: 0, zIndex: 40 }}
                  animate={{
                    rotateX: isFlapOpen ? 180 : 0,
                    zIndex: isFlapOpen ? 10 : 40,
                  }}
                  transition={{
                    rotateX: { duration: 0.54, ease: [0.4, 0, 0.2, 1] },
                    zIndex: { delay: isFlapOpen ? 0.26 : 0, duration: 0 },
                  }}
                  className="origin-top-flap preserve-3d pointer-events-none absolute inset-x-0 top-0 h-32 sm:h-36"
                >
                  {/* Face extérieure du rabat (fermé : base collée à la charnière y=0, pointe en bas) */}
                  <div className="backface-hidden absolute inset-0">
                    <svg
                      viewBox="0 0 400 132"
                      preserveAspectRatio="none"
                      className="size-full overflow-visible"
                    >
                      <path
                        d="M 1 0 L 399 0 L 210 124 Q 200 130 190 124 Z"
                        className="fill-cranberry stroke-pine"
                        strokeWidth="3.5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 22 14 L 200 114 L 378 14"
                        fill="none"
                        className="stroke-gold"
                        strokeWidth="2.5"
                        strokeDasharray="7 6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Face intérieure du rabat (pré-inversée pour que la base reste collée à la charnière y=132 une fois ouvert) */}
                  <div className="backface-hidden rotate-x-180 absolute inset-0">
                    <svg
                      viewBox="0 0 400 132"
                      preserveAspectRatio="none"
                      className="size-full overflow-visible"
                    >
                      <path
                        d="M 1 132 L 399 132 L 210 8 Q 200 2 190 8 Z"
                        className="fill-cream-deep stroke-pine"
                        strokeWidth="3.5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 32 118 L 200 18 L 368 118"
                        fill="none"
                        className="stroke-cranberry/30"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </motion.div>

                {/* Couloir de glisse de la carte : masque strictement tout dépassement sous le bas de l'enveloppe */}
                <div className="pointer-events-none absolute inset-x-0 -top-80 bottom-0 z-20 flex items-end justify-center overflow-hidden">
                  <motion.div
                    initial={{ y: 260, scale: 0.94, opacity: 0 }}
                    animate={
                      isCardOut
                        ? { y: -116, scale: 1, opacity: 1 }
                        : { y: 260, scale: 0.94, opacity: 0 }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 155,
                      damping: 20,
                      mass: 0.95,
                      opacity: { duration: 0.18 },
                    }}
                    className="pointer-events-auto flex w-11/12 flex-col items-center rounded-card border-2 border-pine bg-surface px-6 pb-16 pt-6 text-center shadow-card-soft sm:px-8 sm:pb-20 sm:pt-7"
                  >
                    {/* Étoiles festives animées par Motion */}
                    <div
                      aria-hidden="true"
                      className="mb-2 flex items-center gap-3 text-gold"
                    >
                      {[
                        { id: 'left', sizeClass: 'size-5' },
                        { id: 'center', sizeClass: 'size-7 text-cranberry' },
                        { id: 'right', sizeClass: 'size-5' },
                      ].map((star, idx) => (
                        <motion.svg
                          key={star.id}
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className={star.sizeClass}
                          initial={
                            shouldReduceMotion
                              ? { scale: 1, opacity: 1, y: 0, rotate: 0 }
                              : { scale: 0, opacity: 0, y: 0, rotate: -30 }
                          }
                          animate={
                            !isCardOut
                              ? { scale: 0, opacity: 0, y: 0, rotate: -30 }
                              : shouldReduceMotion
                                ? { scale: 1, opacity: 1, y: 0, rotate: 0 }
                                : {
                                    scale: 1,
                                    opacity: 1,
                                    y: [0, -4, 0],
                                    rotate: [0, 10, 0],
                                  }
                          }
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : {
                                  scale: {
                                    duration: 0.5,
                                    delay: 0.15 + idx * 0.08,
                                    ease: [0.34, 1.56, 0.64, 1],
                                  },
                                  opacity: {
                                    duration: 0.35,
                                    delay: 0.15 + idx * 0.08,
                                  },
                                  y: {
                                    duration: 3.6,
                                    delay: 0.7 + idx * 0.15,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  },
                                  rotate: {
                                    duration: 3.6,
                                    delay: 0.7 + idx * 0.15,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  },
                                }
                          }
                        >
                          <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
                        </motion.svg>
                      ))}
                    </div>

                    <p className="text-xs font-bold uppercase tracking-eyebrow text-pine/75">
                      Tu vas gâter
                    </p>

                    <p
                      className="font-display-wonk mt-2 break-words text-4xl font-bold leading-tight tracking-hero text-cranberry sm:text-5xl"
                      aria-live="polite"
                    >
                      {receiver}
                    </p>

                    <p className="mt-3 text-sm leading-snug text-pine/80">
                      {getPunchline(receiver)}
                    </p>
                  </motion.div>
                </div>

                {/* Poche avant de l'enveloppe : ouverte en haut (pas de bordure supérieure) + plis SVG propres */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-b-card border-x-2 border-b-2 border-pine"
                >
                  <svg
                    viewBox="0 0 400 220"
                    preserveAspectRatio="none"
                    className="size-full"
                  >
                    {/* Rabats latéraux */}
                    <path
                      d="M 0 0 L 200 112 L 0 220 Z"
                      className="fill-cream stroke-pine"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 400 0 L 200 112 L 400 220 Z"
                      className="fill-cream stroke-pine"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    {/* Rabat inférieur arrondi au sommet */}
                    <path
                      d="M 0 220 L 188 106 Q 200 98 212 106 L 400 220 Z"
                      className="fill-surface stroke-pine"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="bg-knit-ribbon absolute inset-x-0 bottom-0 h-4 border-t-2 border-pine" />
                </div>

                {/* Éclats du cachet de cire */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-32 z-50 -translate-x-1/2 -translate-y-1/2 sm:top-36"
                >
                  {isSealBroken &&
                    !shouldReduceMotion &&
                    BURST_PARTICLES.map((particle, idx) => {
                      const rad = (particle.angle * Math.PI) / 180
                      const tx = Math.cos(rad) * particle.dist
                      const ty = Math.sin(rad) * particle.dist

                      return (
                        <motion.svg
                          key={particle.id}
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          initial={{ x: 0, y: 0, scale: 0.25, opacity: 1, rotate: 0 }}
                          animate={{
                            x: tx,
                            y: ty,
                            scale: 1.05,
                            opacity: 0,
                            rotate: idx % 2 === 0 ? 140 : -140,
                          }}
                          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                          className={`absolute -left-2 -top-2 ${particle.sizeClass} ${particle.colorClass}`}
                        >
                          <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
                        </motion.svg>
                      )
                    })}
                </div>

                {/* Cachet de cire doré (bien visible dès l'apparition et cliquable) */}
                <AnimatePresence>
                  {!isSealBroken && (
                    <motion.button
                      type="button"
                      onClick={handleTapSeal}
                      aria-label="Briser le cachet de cire pour ouvrir l'enveloppe"
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{
                        scale: [1, 1.07, 1],
                        rotate: [0, -4, 4, 0],
                        opacity: 1,
                      }}
                      exit={{
                        scale: 1.4,
                        rotate: 16,
                        opacity: 0,
                        transition: { duration: 0.2, ease: 'easeOut' },
                      }}
                      transition={{
                        scale: { duration: 0.9, repeat: Infinity, ease: 'easeInOut' },
                        rotate: { duration: 0.9, repeat: Infinity, ease: 'easeInOut' },
                      }}
                      whileTap={{ scale: 0.92 }}
                      className="absolute left-1/2 top-32 z-50 grid size-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-2 border-pine bg-gold text-pine shadow-gold-pill focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 sm:top-36"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="size-6"
                      >
                        <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
                      </svg>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Action de clôture du tour */}
            <AnimatePresence>
              {isCardOut && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="mt-14 w-full max-w-md"
                >
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2 }}
                    onClick={onComplete}
                    className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-pine px-6 py-3.5 text-base font-bold text-surface shadow-card-sand transition-colors hover:bg-pine-light focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                  >
                    <span>C&apos;est noté ! Cacher et passer au suivant</span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
