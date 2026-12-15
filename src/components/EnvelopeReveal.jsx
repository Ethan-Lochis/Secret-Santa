import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import HandoffCard from './HandoffCard'
import SparkleIcon from './SparkleIcon'
import { EnvelopeFlap, EnvelopePocket, WaxSeal } from './EnvelopeArtwork'
import { EASE_BACK_OUT, EASE_OUT_EXPO } from '../motion/presets'

const FAMILY_PUNCHLINES = [
  'Promis, évite les chaussettes… ou assume-les à fond\u00A0!',
  'Chut\u00A0! Ne lâche rien, même sous la torture de la bûche.',
  'Cadeau 100\u00A0% validé par le comité du pull moche.',
  'Garde le secret jusqu’au déballage sous le sapin\u00A0!',
]

const CARD_STARS = [
  { id: 'left', sizeClass: 'size-5' },
  { id: 'center', sizeClass: 'size-7 text-cranberry' },
  { id: 'right', sizeClass: 'size-5' },
]

const AUTO_OPEN_DELAY_MS = 520

function getPunchline(name) {
  let sum = 0
  for (let i = 0; i < name.length; i += 1) {
    sum += name.charCodeAt(i)
  }
  return FAMILY_PUNCHLINES[sum % FAMILY_PUNCHLINES.length]
}

/**
 * Parcours de révélation individuel anti-spoiler (Pass & Play) :
 * 1. Confirme l'identité du participant via HandoffCard.
 * 2. Ouvre l'enveloppe 3D de manière déclarative avec Motion (cachet -> rabat -> carte).
 * 3. Ne monte le destinataire dans le DOM qu'à l'ouverture effective (zéro fuite DOM + aria-live fiable).
 */
export default function EnvelopeReveal({ giver, receiver, onCancel, onComplete }) {
  const [step, setStep] = useState('handoff') // 'handoff' | 'envelope'
  const [isOpen, setIsOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (step !== 'envelope' || isOpen || shouldReduceMotion) return undefined

    const timer = window.setTimeout(() => {
      setIsOpen(true)
    }, AUTO_OPEN_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [step, isOpen, shouldReduceMotion])

  function handleConfirmIdentity() {
    setIsOpen(Boolean(shouldReduceMotion))
    setStep('envelope')
  }

  const flapDelay = shouldReduceMotion ? 0 : 0.2
  const cardDelay = shouldReduceMotion ? 0 : 0.52
  const ctaDelay = shouldReduceMotion ? 0 : 0.72

  return (
    <div className="mx-auto w-full max-w-xl">
      <AnimatePresence mode="wait">
        {step === 'handoff' ? (
          <HandoffCard
            key="handoff"
            giver={giver}
            onConfirm={handleConfirmIdentity}
            onCancel={onCancel}
          />
        ) : (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -14 }}
            transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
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
              animate={{ y: isOpen ? 28 : 0 }}
              transition={{
                duration: 0.55,
                delay: cardDelay,
                ease: EASE_OUT_EXPO,
              }}
              className="perspective-envelope relative mt-44 w-full max-w-md sm:mt-48"
            >
              <div className="relative mx-auto h-52 w-full sm:h-56">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-0 rounded-b-card border-2 border-pine bg-cream-deep shadow-card-sand-lg"
                />

                <EnvelopeFlap isOpen={isOpen} delay={flapDelay} />

                {/* Couloir de glisse de la carte : contenu secret monté uniquement lorsque isOpen est vrai */}
                <div
                  aria-live="polite"
                  className="pointer-events-none absolute inset-x-0 -top-80 bottom-0 z-20 flex items-end justify-center overflow-hidden"
                >
                  {isOpen && (
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? { y: -116, scale: 1, opacity: 1 }
                          : { y: 260, scale: 0.94, opacity: 0 }
                      }
                      animate={{ y: -116, scale: 1, opacity: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 155,
                        damping: 20,
                        mass: 0.95,
                        delay: cardDelay,
                        opacity: { duration: 0.18, delay: cardDelay },
                      }}
                      className="pointer-events-auto flex w-11/12 flex-col items-center rounded-card border-2 border-pine bg-surface px-6 pb-16 pt-6 text-center shadow-card-soft sm:px-8 sm:pb-20 sm:pt-7"
                    >
                      <div
                        aria-hidden="true"
                        className="mb-2 flex items-center gap-3 text-gold"
                      >
                        {CARD_STARS.map((star, idx) => (
                          <motion.span
                            key={star.id}
                            initial={
                              shouldReduceMotion
                                ? { scale: 1, opacity: 1, y: 0, rotate: 0 }
                                : { scale: 0, opacity: 0, y: 0, rotate: -30 }
                            }
                            animate={
                              shouldReduceMotion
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
                                      delay: cardDelay + 0.15 + idx * 0.08,
                                      ease: EASE_BACK_OUT,
                                    },
                                    opacity: {
                                      duration: 0.35,
                                      delay: cardDelay + 0.15 + idx * 0.08,
                                    },
                                    y: {
                                      duration: 3.6,
                                      delay: cardDelay + 0.7 + idx * 0.15,
                                      repeat: Infinity,
                                      ease: 'easeInOut',
                                    },
                                    rotate: {
                                      duration: 3.6,
                                      delay: cardDelay + 0.7 + idx * 0.15,
                                      repeat: Infinity,
                                      ease: 'easeInOut',
                                    },
                                  }
                            }
                          >
                            <SparkleIcon className={star.sizeClass} />
                          </motion.span>
                        ))}
                      </div>

                      <p className="text-xs font-bold uppercase tracking-eyebrow text-pine/75">
                        Tu vas gâter
                      </p>

                      <p className="font-display mt-2 break-words text-4xl font-bold leading-tight tracking-hero text-cranberry sm:text-5xl">
                        {receiver}
                      </p>

                      <p className="mt-3 text-sm leading-snug text-pine/80">
                        {getPunchline(receiver)}
                      </p>
                    </motion.div>
                  )}
                </div>

                <EnvelopePocket />

                <WaxSeal
                  isOpen={isOpen}
                  shouldReduceMotion={shouldReduceMotion}
                  onBreak={() => setIsOpen(true)}
                />
              </div>
            </motion.div>

            {/* Action de clôture du tour */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: ctaDelay }}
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
