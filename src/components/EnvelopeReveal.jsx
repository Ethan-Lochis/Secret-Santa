import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'

const RACING_PUNCHLINES = [
  'Vitesse. Je suis la vitesse. Et un super cadeau\u00A0!',
  'Chut\u00A0! Ne lâche rien avant le drapeau à damier.',
  'Cadeau 100\u00A0% validé par l’écurie Rust-eze #95.',
  'Garde le secret jusqu’au podium de Radiator Springs\u00A0!',
]

function getPunchline(name) {
  let sum = 0
  for (let i = 0; i < name.length; i += 1) {
    sum += name.charCodeAt(i)
  }
  return RACING_PUNCHLINES[sum % RACING_PUNCHLINES.length]
}

/**
 * Parcours de révélation individuel anti-spoiler (Pass & Play Pit-Stop #95) :
 * 1. Demande au pilote de prendre le téléphone et de valider son identité.
 * 2. Déclenche les feux de départ du stand Pit-Stop #95 puis ouvre les portes coulissantes.
 * 3. Révèle la cible secrète avec des éclairs GSAP avant de refermer pour le pilote suivant.
 */
export default function EnvelopeReveal({ giver, receiver, onCancel, onComplete }) {
  const [step, setStep] = useState('handoff') // 'handoff' | 'pitstop'
  const [pitPhase, setPitPhase] = useState('light-1') // 'light-1' | 'light-2' | 'go' | 'revealed'

  const sparklesRef = useRef(null)

  useEffect(() => {
    if (step !== 'pitstop') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const light2Timer = window.setTimeout(() => {
      setPitPhase('light-2')
    }, 320)

    const goTimer = window.setTimeout(() => {
      setPitPhase('go')
    }, 660)

    const revealTimer = window.setTimeout(() => {
      setPitPhase('revealed')
    }, 1050)

    return () => {
      window.clearTimeout(light2Timer)
      window.clearTimeout(goTimer)
      window.clearTimeout(revealTimer)
    }
  }, [step])

  function handleConfirmIdentity() {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    setPitPhase(prefersReduced ? 'revealed' : 'light-1')
    setStep('pitstop')
  }

  useEffect(() => {
    if (pitPhase !== 'revealed' || !sparklesRef.current) return undefined

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const bolts = sparklesRef.current.querySelectorAll('[data-sparkle]')
      gsap.fromTo(
        bolts,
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

      gsap.to(bolts, {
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
  }, [pitPhase])

  const isLight1On = true
  const isLight2On = pitPhase === 'light-2' || pitPhase === 'go' || pitPhase === 'revealed'
  const isGreenOn = pitPhase === 'go' || pitPhase === 'revealed'
  const isDoorsOpen = pitPhase === 'go' || pitPhase === 'revealed'
  const isRevealed = pitPhase === 'revealed'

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
            className="rounded-card-lg border-2 border-asphalt bg-surface p-6 text-center shadow-card-sand-lg sm:p-10"
          >
            <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl border-2 border-asphalt bg-bolt-tint text-asphalt">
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

            <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-mcqueen">
              Alerte anti-curieux &bull; Stand #95
            </p>

            <h1
              id="reveal-step-title"
              className="font-display-racing mt-2 text-3xl tracking-hero text-asphalt sm:text-4xl"
            >
              Passez le téléphone à{' '}
              <span className="text-mcqueen">{giver}</span>
            </h1>

            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-asphalt/80">
              Vérifie que personne ne lorgne par-dessus ton épaule, puis entre
              dans ton stand Pit-Stop pour découvrir à qui tu offres un cadeau.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2 }}
                onClick={handleConfirmIdentity}
                className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-asphalt bg-mcqueen px-6 py-3.5 text-base font-bold text-surface shadow-cta transition-colors hover:bg-mcqueen-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span>C&apos;est moi ({giver}), j&apos;entre au stand&nbsp;!</span>
              </motion.button>

              <button
                type="button"
                onClick={onCancel}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-bold text-asphalt/75 transition-colors hover:bg-asphalt-tint hover:text-asphalt focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                Oups, mauvais pilote &middot; Retour à la grille
              </button>
            </div>
          </motion.div>
        )}

        {step === 'pitstop' && (
          <motion.div
            key="pitstop"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <h1
              id="reveal-step-title"
              className="mb-4 text-xs font-bold uppercase tracking-eyebrow-wide text-mcqueen"
            >
              Stand Pit-Stop #95 de {giver}
            </h1>

            {/* Portique des feux de départ */}
            <div className="mb-4 flex items-center gap-3 rounded-2xl border-2 border-asphalt bg-asphalt px-5 py-2.5 shadow-card-soft">
              <span
                aria-hidden="true"
                className={`size-4 rounded-full border border-surface/20 transition-all duration-200 ${
                  isLight1On && !isGreenOn
                    ? 'scale-110 bg-mcqueen'
                    : 'bg-asphalt-light opacity-40'
                }`}
              />
              <span
                aria-hidden="true"
                className={`size-4 rounded-full border border-surface/20 transition-all duration-200 ${
                  isLight2On && !isGreenOn
                    ? 'scale-110 bg-mcqueen'
                    : 'bg-asphalt-light opacity-40'
                }`}
              />
              <span
                aria-hidden="true"
                className={`size-4 rounded-full border border-surface/20 transition-all duration-200 ${
                  isGreenOn
                    ? 'scale-125 bg-pit-green'
                    : 'bg-asphalt-light opacity-40'
                }`}
              />
              <span className="font-display-racing ml-2 text-xs uppercase tracking-eyebrow text-bolt">
                {isGreenOn ? 'Ka-Chow !' : 'Prêt…'}
              </span>
            </div>

            {/* Garage Pit-Stop #95 avec portes coulissantes */}
            <div className="relative w-full max-w-md overflow-hidden rounded-card-lg border-2 border-asphalt bg-surface shadow-card-sand-lg">
              {/* Bande supérieure à damier */}
              <div
                aria-hidden="true"
                className="bg-checkered-band h-3.5 w-full border-b-2 border-asphalt"
              />

              {/* Intérieur du stand : Fiche cible secrète */}
              <div className="relative flex min-h-64 flex-col items-center justify-center px-6 py-8 text-center sm:px-8 sm:py-10">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={
                    isRevealed
                      ? { scale: 1, opacity: 1 }
                      : isDoorsOpen
                        ? { scale: 0.96, opacity: 0.7 }
                        : { scale: 0.9, opacity: 0 }
                  }
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  {/* Éclairs animés par GSAP */}
                  <div
                    ref={sparklesRef}
                    aria-hidden="true"
                    className="mb-3 flex items-center gap-3 text-bolt-dark"
                  >
                    <svg
                      data-sparkle
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M13.5 2L4.5 13.5h6.5L9.5 22l10-12h-6.5L13.5 2z" />
                    </svg>
                    <svg
                      data-sparkle
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-7 text-mcqueen"
                    >
                      <path d="M13.5 2L4.5 13.5h6.5L9.5 22l10-12h-6.5L13.5 2z" />
                    </svg>
                    <svg
                      data-sparkle
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M13.5 2L4.5 13.5h6.5L9.5 22l10-12h-6.5L13.5 2z" />
                    </svg>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-eyebrow text-asphalt/75">
                    Ta cible secrète
                  </p>

                  <p
                    className="font-display-racing mt-2 break-words text-4xl leading-tight tracking-hero text-mcqueen sm:text-5xl"
                    aria-live="polite"
                  >
                    {receiver}
                  </p>

                  <p className="mt-3 max-w-xs text-sm text-asphalt/75">
                    {getPunchline(receiver)}
                  </p>
                </motion.div>

                {/* Porte gauche du garage Pit-Stop */}
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '0%' }}
                  animate={{ x: isDoorsOpen ? '-102%' : '0%' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 left-0 z-20 flex w-1/2 items-center justify-end border-r-2 border-asphalt bg-mcqueen pr-3"
                >
                  <div className="bg-racing-ribbon absolute inset-y-0 left-0 w-3 border-r-2 border-asphalt" />
                  <span className="font-display-racing rounded-xl border-2 border-asphalt bg-bolt px-3 py-1.5 text-xl text-asphalt shadow-bolt-pill">
                    #95
                  </span>
                </motion.div>

                {/* Porte droite du garage Pit-Stop */}
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '0%' }}
                  animate={{ x: isDoorsOpen ? '102%' : '0%' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-1/2 items-center justify-start border-l-2 border-asphalt bg-asphalt pl-3"
                >
                  <div className="bg-racing-ribbon absolute inset-y-0 right-0 w-3 border-l-2 border-asphalt" />
                  <span className="grid size-11 place-items-center rounded-xl border-2 border-bolt bg-mcqueen text-bolt">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-6"
                    >
                      <path d="M13.5 2L4.5 13.5h6.5L9.5 22l10-12h-6.5L13.5 2z" />
                    </svg>
                  </span>
                </motion.div>
              </div>

              {/* Bande inférieure à damier */}
              <div
                aria-hidden="true"
                className="bg-checkered-band h-3.5 w-full border-t-2 border-asphalt"
              />
            </div>

            {/* Action de clôture du tour */}
            <AnimatePresence>
              {isRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="mt-8 w-full max-w-md"
                >
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2 }}
                    onClick={onComplete}
                    className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-asphalt bg-asphalt px-6 py-3.5 text-base font-bold text-surface shadow-card-sand transition-colors hover:bg-asphalt-light focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                  >
                    <span>Ka-Chow&nbsp;! Fermer le stand et passer au suivant</span>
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
