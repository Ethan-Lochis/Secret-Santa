import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'

const GUIDE_STEPS = [
  {
    number: 'I',
    title: 'Inscrivez les joueurs',
    detail: 'Au moins 3 convives autour de la table',
  },
  {
    number: 'II',
    title: 'Le croupier bat les cartes',
    detail: 'Tirage strict, impossible de se piocher',
  },
  {
    number: 'III',
    title: 'Retournez sous la table',
    detail: 'Chacun découvre sa cible à l’abri des regards',
  },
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
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * Écran 1 — Accueil (Landing) « Casino Clandestin du Pôle Nord ».
 * Ambiance speakeasy de décembre : vert billard profond, velours bordeaux,
 * laiton doré et carte de tarot/règles animée par GSAP.
 */
export default function Landing({ onStart }) {
  const decoLeftRef = useRef(null)
  const decoRightRef = useRef(null)
  const cardDeckRef = useRef(null)
  const cardBackLeftRef = useRef(null)
  const cardBackRightRef = useRef(null)
  const sealRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Flottement feutré des enseignes de cartes en arrière-plan
      gsap.to(decoLeftRef.current, {
        y: -14,
        rotation: 8,
        duration: 4.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(decoRightRef.current, {
        y: 16,
        rotation: -10,
        duration: 5.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // Entrée théâtrale de la carte « Règles du Salon » et de son éventail
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from(cardDeckRef.current, {
        opacity: 0,
        y: 34,
        scale: 0.94,
        duration: 0.7,
        clearProps: 'transform',
      })
        .from(
          cardBackLeftRef.current,
          {
            rotation: 0,
            x: 18,
            opacity: 0,
            duration: 0.55,
          },
          '-=0.45'
        )
        .from(
          cardBackRightRef.current,
          {
            rotation: 0,
            x: -18,
            opacity: 0,
            duration: 0.55,
          },
          '-=0.5'
        )
        .from(
          '.guide-step-row',
          {
            opacity: 0,
            x: 16,
            duration: 0.42,
            stagger: 0.1,
          },
          '-=0.35'
        )
        .from(
          sealRef.current,
          {
            scale: 0,
            rotation: -24,
            duration: 0.55,
            ease: 'back.out(1.9)',
          },
          '-=0.25'
        )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      className="relative flex-1 overflow-x-clip"
      aria-labelledby="landing-title"
    >
      {/* Enseignes de cartes discrètes en arrière-plan */}
      <div
        ref={decoLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-12 select-none font-serif-display text-hero-xl text-brass-tint opacity-75 sm:left-4"
      >
        ♠
      </div>

      <div
        ref={decoRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-4 select-none font-serif-display text-hero-xl text-velvet-tint opacity-90 sm:right-10"
      >
        ♦
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-6 sm:px-8 sm:pt-10 md:px-12 lg:min-h-hero lg:grid-cols-hero lg:gap-14 lg:py-12">
        {/* Colonne gauche : Hero */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex max-w-2xl flex-col items-start"
        >
          {/* Surtitre Art Déco */}
          <motion.div
            variants={heroItemVariants}
            className="inline-flex items-center gap-3 rounded-full border border-brass-line bg-baize/80 px-4 py-1.5"
          >
            <span
              aria-hidden="true"
              className="shadow-neon-dot size-2 rounded-full bg-neon-ruby"
            />
            <span className="text-xs font-semibold uppercase tracking-eyebrow-wide text-champagne">
              Casino Clandestin · Décembre
            </span>
          </motion.div>

          {/* Titre dramatique */}
          <motion.h1
            id="landing-title"
            variants={heroItemVariants}
            className="font-serif-display mt-6 text-balance text-hero-sm font-black leading-hero tracking-hero text-ivory sm:text-hero-md lg:text-hero-lg xl:text-hero-xl"
          >
            <span className="block">Les jeux sont</span>
            <span className="text-glow-gold block italic text-champagne">
              faits en secret.
            </span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            variants={heroItemVariants}
            className="mt-6 max-w-subtitle text-pretty text-base leading-relaxed text-ivory-muted sm:mt-7 sm:text-lg sm:leading-8"
          >
            Passez l&apos;appareil sous la table. Un tirage feutré à l&apos;abri
            des regards, des cartes retournées en privé et aucun papier
            compromettant sous le sapin.
          </motion.p>

          {/* CTA & Mention confidentialité */}
          <motion.div
            variants={heroItemVariants}
            className="mt-8 flex w-full flex-col items-start gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-5"
          >
            <motion.button
              type="button"
              onClick={onStart}
              whileHover={{ y: -2 }}
              whileTap={{ y: 3 }}
              transition={{ type: 'spring', stiffness: 450, damping: 26 }}
              className="bg-velvet-gradient shadow-velvet-cta active:shadow-velvet-cta-pressed inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border border-champagne/45 px-8 text-base font-bold text-ivory transition-colors hover:border-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night sm:w-auto"
            >
              <span>Entrer dans le salon</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-5 shrink-0 text-champagne"
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </motion.button>

            <div className="flex items-center gap-2.5 px-1 text-ivory-muted">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-4.5 shrink-0 text-champagne"
              >
                <rect x="4" y="9" width="12" height="8" rx="2" />
                <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
              </svg>
              <span className="text-sm font-medium">
                Rien ne quitte cet appareil
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Colonne droite : Carte de Tarot / Règles du Salon */}
        <div className="relative mx-auto w-full max-w-md py-6 lg:py-0">
          <div ref={cardDeckRef} className="relative">
            {/* Cartes en éventail derrière la carte principale */}
            <div
              ref={cardBackLeftRef}
              aria-hidden="true"
              className="bg-tarot-back bg-artdeco-grid absolute inset-2 -rotate-6 rounded-card-lg border border-brass-line opacity-80"
            />
            <div
              ref={cardBackRightRef}
              aria-hidden="true"
              className="bg-baize-card absolute inset-2 rotate-6 rounded-card-lg border border-brass-line opacity-75"
            />

            {/* Carte principale vert billard & double cadre laiton */}
            <div className="bg-baize-card shadow-speakeasy-lg relative z-10 overflow-hidden rounded-card-lg border border-brass-line-strong p-3 sm:p-4">
              <div className="rounded-card border border-brass-line p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-brass-line pb-4">
                  <span className="text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
                    Règles du cercle
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-serif-display text-lg text-champagne"
                  >
                    ✦ ♠ ✦
                  </span>
                </div>

                <ol className="mt-6 flex flex-col gap-5 sm:mt-7 sm:gap-6">
                  {GUIDE_STEPS.map((step, index) => (
                    <li
                      key={step.number}
                      className={`guide-step-row flex items-start gap-4 ${
                        index < GUIDE_STEPS.length - 1
                          ? 'border-b border-brass-line pb-5 sm:pb-6'
                          : ''
                      }`}
                    >
                      <span className="font-serif-display grid size-9 shrink-0 place-items-center rounded-lg border border-brass-line-strong bg-night/70 text-sm font-bold text-champagne">
                        {step.number}
                      </span>
                      <div className="min-w-0">
                        <p className="font-serif-display text-lg font-bold leading-snug text-ivory sm:text-xl">
                          {step.title}
                        </p>
                        <p className="mt-1 text-sm text-ivory-muted">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Sceau laiton en bas à droite */}
            <div
              ref={sealRef}
              aria-hidden="true"
              className="bg-brass-gradient shadow-brass-pill absolute -bottom-5 -right-3 z-20 grid size-18 -rotate-6 place-items-center rounded-full border-2 border-night text-night sm:-bottom-6 sm:-right-4 sm:size-20"
            >
              <div className="grid size-14 place-items-center rounded-full border border-night/35 sm:size-16">
                <span className="font-serif-display text-2xl font-black leading-none">
                  ✦
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
