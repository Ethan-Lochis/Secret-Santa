import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'

const GUIDE_STEPS = [
  { number: '01', label: 'Inscrivez les pilotes sur la grille de départ' },
  { number: '02', label: 'Le système tire au sort les paires' },
  { number: '03', label: 'Chacun découvre sa cible en secret au stand' },
]

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
}

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * Écran 1 — Accueil (Landing) Édition Flash McQueen #95 (Route 66 claire),
 * combinant Motion (entrées séquencées & interactions) et GSAP (décors racing & carte Briefing).
 */
export default function Landing({ onStart }) {
  const rootRef = useRef(null)
  const decoLeftRef = useRef(null)
  const decoRightRef = useRef(null)
  const cardRef = useRef(null)
  const boltDotRef = useRef(null)
  const cardBadgeRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Flottement dynamique des icônes décoratives racing
      gsap.to(decoLeftRef.current, {
        y: -14,
        rotation: 10,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(decoRightRef.current, {
        y: 16,
        rotation: -8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // Timeline d'entrée façon arrivée au stand de la carte Briefing
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from(cardRef.current, {
        opacity: 0,
        x: 36,
        y: 24,
        rotate: 5,
        scale: 0.95,
        duration: 0.6,
        clearProps: 'transform',
      })
        .from(
          boltDotRef.current,
          {
            scale: 0,
            duration: 0.42,
            ease: 'back.out(1.8)',
          },
          '-=0.38'
        )
        .from(
          '.guide-step-row',
          {
            opacity: 0,
            x: 20,
            duration: 0.38,
            stagger: 0.1,
          },
          '-=0.28'
        )
        .from(
          cardBadgeRef.current,
          {
            scale: 0,
            rotation: -20,
            duration: 0.48,
            ease: 'back.out(1.9)',
          },
          '-=0.25'
        )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative flex flex-1 flex-col justify-center overflow-clip"
      aria-labelledby="landing-title"
    >
      {/* Décor haut-gauche : Éclair #95 */}
      <div
        ref={decoLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-6 size-32 rotate-6 opacity-20 sm:-left-6 sm:top-8 sm:size-40"
      >
        <svg viewBox="0 0 120 120" fill="none" className="size-full text-mcqueen">
          <path
            d="M72 8L22 66h34l-10 46 52-60H64l8-44z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Décor bas-droite : Trophée Piston Cup */}
      <div
        ref={decoRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-8 size-36 -rotate-6 opacity-20 sm:-bottom-6 sm:right-6 sm:size-48"
      >
        <svg viewBox="0 0 120 120" fill="none" className="size-full text-bolt-dark">
          <path
            d="M32 22h56v24c0 16-12 28-28 28S32 62 32 46V22z"
            fill="currentColor"
          />
          <path
            d="M32 28H18c0 14 6 22 14 22M88 28h14c0 14-6 22-14 22"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <rect x="52" y="74" width="16" height="18" fill="currentColor" />
          <rect x="36" y="92" width="48" height="12" rx="4" fill="currentColor" />
        </svg>
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-6 sm:px-8 sm:py-8 md:px-12 lg:grid-cols-hero lg:gap-12 lg:py-6">
        {/* Colonne gauche : Hero */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex max-w-3xl flex-col items-start"
        >
          {/* Badge Flash McQueen */}
          <motion.span
            variants={heroItemVariants}
            className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-asphalt bg-bolt-tint px-4 py-1.5 text-xs font-bold uppercase tracking-eyebrow text-asphalt"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="size-3.5 text-mcqueen"
            >
              <path d="M13.5 2L4.5 13.5h6.5L9.5 22l10-12h-6.5L13.5 2z" />
            </svg>
            <span>Édition Flash McQueen &bull; Ka-Chow !</span>
          </motion.span>

          {/* Titre principal */}
          <motion.h1
            id="landing-title"
            variants={heroItemVariants}
            className="font-display-racing text-balance text-hero-sm leading-hero tracking-hero text-asphalt sm:text-hero-md lg:text-hero-lg xl:text-hero-xl"
          >
            <span className="block">Qui gâte</span>
            <span className="block text-mcqueen">qui ?</span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            variants={heroItemVariants}
            className="mt-6 max-w-subtitle text-pretty text-lg leading-relaxed text-asphalt/85 sm:mt-7 sm:text-xl sm:leading-8"
          >
            Le Secret Santa le plus rapide de Radiator Springs ! Un tirage turbo
            100 % privé sur un seul téléphone, garanti sans fuite dans les stands.
          </motion.p>

          {/* CTA & Mention confidentialité */}
          <motion.div
            variants={heroItemVariants}
            className="mt-8 flex w-full flex-col items-start gap-4 sm:mt-9 sm:flex-row sm:items-center"
          >
            <motion.button
              type="button"
              onClick={onStart}
              whileHover={{ y: -2 }}
              whileTap={{ y: 4 }}
              transition={{ type: 'spring', stiffness: 450, damping: 26 }}
              className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-asphalt bg-mcqueen px-7 text-base font-bold text-surface shadow-cta transition-colors hover:bg-mcqueen-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-asphalt focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:w-auto"
            >
              <span>Ka-Chow ! En piste</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-5 shrink-0"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </motion.button>

            <div className="flex items-center gap-2 px-1">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-4 shrink-0 text-mcqueen"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span className="text-sm font-semibold text-asphalt/80">
                Zéro fuite dans les stands
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Colonne droite : Carte Briefing de course */}
        <div className="relative mx-auto w-full max-w-md pb-6 pt-4 lg:pb-0 lg:pt-0">
          <div ref={cardRef} className="relative rotate-2">
            {/* Pastille jaune éclair en haut à gauche */}
            <div
              ref={boltDotRef}
              aria-hidden="true"
              className="absolute -left-4 -top-4 z-0 size-16 rounded-full bg-bolt sm:-left-5 sm:-top-5 sm:size-20"
            />

            {/* Carte principale asphalte façon stand Piston Cup */}
            <div className="relative z-10 overflow-hidden rounded-card border-2 border-asphalt bg-asphalt shadow-card-sand sm:rounded-card-lg sm:shadow-card-sand-lg">
              <div
                aria-hidden="true"
                className="bg-checkered-band h-3 w-full border-b-2 border-asphalt"
              />
              <div className="p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-eyebrow-wide text-bolt">
                    Briefing de course &bull; #95
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-6 shrink-0 text-bolt"
                  >
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <line x1="4" x2="4" y1="22" y2="15" />
                  </svg>
                </div>

                <ol className="mt-7 flex flex-col gap-6 sm:mt-9 sm:gap-7">
                  {GUIDE_STEPS.map((step, index) => (
                    <li
                      key={step.number}
                      className={`guide-step-row flex items-center gap-5 ${
                        index < GUIDE_STEPS.length - 1
                          ? 'border-b border-dashed border-surface/20 pb-6'
                          : ''
                      }`}
                    >
                      <span className="font-display-racing tabular-nums text-2xl leading-none text-bolt sm:text-3xl">
                        {step.number}
                      </span>
                      <span className="font-display-racing text-lg leading-snug text-surface sm:text-xl">
                        {step.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div
                aria-hidden="true"
                className="bg-checkered-band h-3 w-full border-t-2 border-asphalt"
              />
            </div>

            {/* Badge #95 en bas à droite */}
            <div
              ref={cardBadgeRef}
              aria-hidden="true"
              className="absolute -bottom-5 -right-3 z-20 grid size-20 -rotate-6 place-items-center rounded-badge border-2 border-asphalt bg-bolt drop-shadow-badge sm:-bottom-6 sm:-right-4 sm:size-24 sm:rounded-badge-lg"
            >
              <span className="font-display-racing text-3xl text-mcqueen sm:text-4xl">
                95
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
