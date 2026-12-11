import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'

const FAMILY_PUNCHLINES = [
  'Promis, évite les chaussettes… ou assume-les à fond !',
  'Chut ! Ne lâche rien, même sous la torture de la bûche.',
  'Cadeau 100 % validé par le comité du pull moche.',
  'Garde le secret jusqu’au déballage sous le sapin !',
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
 * 2. Fait apparaître un paquet/enveloppe kitsch tricoté qui s'ouvre pour révéler le destinataire.
 * 3. Permet de refermer/masquer le résultat avant de passer l'appareil au suivant.
 */
export default function EnvelopeReveal({ giver, receiver, onCancel, onComplete }) {
  const [step, setStep] = useState('handoff') // 'handoff' | 'envelope'
  const [envelopePhase, setEnvelopePhase] = useState('sealed') // 'sealed' | 'opening' | 'revealed'

  const sparklesRef = useRef(null)

  useEffect(() => {
    if (step !== 'envelope') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const openTimer = window.setTimeout(() => {
      setEnvelopePhase('opening')
    }, 420)

    const revealTimer = window.setTimeout(() => {
      setEnvelopePhase('revealed')
    }, 900)

    return () => {
      window.clearTimeout(openTimer)
      window.clearTimeout(revealTimer)
    }
  }, [step])

  function handleConfirmIdentity() {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    setEnvelopePhase(prefersReduced ? 'revealed' : 'sealed')
    setStep('envelope')
  }

  useEffect(() => {
    if (envelopePhase !== 'revealed' || !sparklesRef.current) return undefined

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const stars = sparklesRef.current.querySelectorAll('[data-sparkle]')
      gsap.fromTo(
        stars,
        { scale: 0, opacity: 0, rotation: -30 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'back.out(2)',
        }
      )

      gsap.to(stars, {
        y: -5,
        rotation: 12,
        duration: 1.8,
        stagger: 0.15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.55,
      })
    })

    return () => mm.revert()
  }, [envelopePhase])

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
            className="rounded-card-lg border-2 border-pine bg-surface p-6 text-center shadow-card-sand-lg sm:p-10"
          >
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
              Vérifie que personne ne lorgne par-dessus ton épaule, puis déchire
              ton paquet mal emballé pour découvrir à qui tu offres un cadeau.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2 }}
                onClick={handleConfirmIdentity}
                className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-pine bg-cranberry px-6 py-3.5 text-base font-bold text-surface shadow-cta transition-colors hover:bg-cranberry-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span>C&apos;est moi ({giver}), déchirer le paquet !</span>
              </motion.button>

              <button
                type="button"
                onClick={onCancel}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-bold text-pine/75 transition-colors hover:bg-pine-tint hover:text-pine focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                Oups, mauvais pull · Retour à la liste
              </button>
            </div>
          </motion.div>
        )}

        {step === 'envelope' && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <h1
              id="reveal-step-title"
              className="mb-4 text-xs font-bold uppercase tracking-eyebrow-wide text-cranberry"
            >
              Paquet secret de {giver}
            </h1>

            {/* Scène enveloppe 3D */}
            <div className="perspective-envelope relative mt-28 w-full max-w-md sm:mt-32">
              <div className="relative mx-auto h-52 w-full sm:h-56">
                {/* Dos intérieur de l'enveloppe */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-0 rounded-card border-2 border-pine bg-cream-deep shadow-card-sand-lg"
                />

                {/* Rabat supérieur articulé en 3D : passe derrière la lettre une fois ouvert */}
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: isFlapOpen ? -180 : 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`origin-top-flap preserve-3d pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-32 ${
                    isFlapOpen ? 'z-10' : 'z-40'
                  }`}
                >
                  <div className="clip-envelope-flap size-full rounded-t-card bg-cranberry" />
                </motion.div>

                {/* Carte secrète qui glisse hors de l'enveloppe */}
                <motion.div
                  initial={{ y: 16, scale: 0.94, opacity: 0 }}
                  animate={
                    isCardOut
                      ? { y: -96, scale: 1, opacity: 1 }
                      : isFlapOpen
                        ? { y: -24, scale: 0.97, opacity: 1 }
                        : { y: 16, scale: 0.94, opacity: 0 }
                  }
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative mx-auto flex w-11/12 flex-col items-center rounded-card border-2 border-pine bg-surface px-6 py-6 text-center shadow-card-soft sm:px-8 sm:py-7 ${
                    isCardOut ? 'z-40' : 'z-20'
                  }`}
                >
                  {/* Étoiles festives animées par GSAP */}
                  <div
                    ref={sparklesRef}
                    aria-hidden="true"
                    className="mb-2 flex items-center gap-3 text-gold"
                  >
                    <svg
                      data-sparkle
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
                    </svg>
                    <svg
                      data-sparkle
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-7 text-cranberry"
                    >
                      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
                    </svg>
                    <svg
                      data-sparkle
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
                    </svg>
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

                  <p className="mt-3 text-sm text-pine/75">
                    {getPunchline(receiver)}
                  </p>
                </motion.div>

                {/* Poche avant de l'enveloppe avec ruban tricoté */}
                <div
                  aria-hidden="true"
                  className="clip-envelope-pocket pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-card border-2 border-pine bg-surface"
                >
                  <div className="bg-knit-ribbon absolute inset-x-0 bottom-0 h-4 border-t-2 border-pine" />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 rounded-card border-2 border-pine"
                />

                {/* Cachet de cire doré */}
                <AnimatePresence>
                  {!isFlapOpen && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 1.3, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="pointer-events-none absolute left-1/2 top-28 z-50 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-pine bg-gold text-pine shadow-gold-pill sm:top-32"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="size-6"
                      >
                        <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Action de clôture du tour */}
            <AnimatePresence>
              {isCardOut && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.15 }}
                  className="mt-8 w-full max-w-md"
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
