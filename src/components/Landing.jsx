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
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

const heroItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * Écran 1 — Accueil (Landing) « Salon Privé · Casino Clandestin du Pôle Nord ».
 * Luxe éditorial sobre : tapis émeraude, laiton brossé, velours bordeaux,
 * éventail de cartes 3D interactif au pointeur piloté par GSAP.
 */
export default function Landing({ onStart }) {
  const cardDeckRef = useRef(null)
  const cardTiltRef = useRef(null)
  const cardSheenRef = useRef(null)
  const cardBackLeftRef = useRef(null)
  const cardBackRightRef = useRef(null)
  const sealRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Entrée posée et théâtrale de la carte « Règles du Salon » et de son éventail
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from(cardDeckRef.current, {
        opacity: 0,
        y: 34,
        scale: 0.94,
        duration: 0.72,
        clearProps: 'transform',
      })
        .from(
          cardBackLeftRef.current,
          {
            rotation: 0,
            x: 20,
            opacity: 0,
            duration: 0.56,
          },
          '-=0.46'
        )
        .from(
          cardBackRightRef.current,
          {
            rotation: 0,
            x: -20,
            opacity: 0,
            duration: 0.56,
          },
          '-=0.5'
        )
        .from(
          '.guide-step-row',
          {
            opacity: 0,
            x: 14,
            duration: 0.42,
            stagger: 0.1,
          },
          '-=0.36'
        )
        .from(
          sealRef.current,
          {
            scale: 0,
            rotation: -20,
            duration: 0.55,
            ease: 'back.out(1.8)',
          },
          '-=0.24'
        )
    })

    return () => mm.revert()
  }, [])

  // Tilt 3D interactif et reflet métallique discret sur la carte de présentation
  function handleDeckPointerMove(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!cardTiltRef.current) return

    const rect = event.currentTarget.getBoundingClientRect()
    const relX = (event.clientX - rect.left) / rect.width
    const relY = (event.clientY - rect.top) / rect.height

    gsap.to(cardTiltRef.current, {
      rotateY: (relX - 0.5) * 12,
      rotateX: (0.5 - relY) * 10,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })

    if (cardSheenRef.current) {
      gsap.to(cardSheenRef.current, {
        xPercent: (relX - 0.5) * 80,
        yPercent: (relY - 0.5) * 80,
        opacity: 0.5,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }

  function handleDeckPointerLeave() {
    if (cardTiltRef.current) {
      gsap.to(cardTiltRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    if (cardSheenRef.current) {
      gsap.to(cardSheenRef.current, {
        xPercent: 0,
        yPercent: 0,
        opacity: 0.14,
        duration: 0.5,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }

  return (
    <section
      className="relative flex-1 overflow-x-clip"
      aria-labelledby="landing-title"
    >
      {/* Contenu principal */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-8 sm:px-8 sm:pt-12 md:px-12 lg:min-h-hero lg:grid-cols-hero lg:gap-16 lg:py-12">
        {/* Colonne gauche : Hero éditorial */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex max-w-2xl flex-col items-start"
        >
          {/* Surtitre éditorial avec filet laiton */}
          <motion.div
            variants={heroItemVariants}
            className="flex items-center gap-3.5"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-champagne/70"
            />
            <span className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
              Cercle Privé de Décembre
            </span>
          </motion.div>

          {/* Titre dramatique (point focal en feuille d'or) */}
          <motion.h1
            id="landing-title"
            variants={heroItemVariants}
            className="font-serif-display mt-5 text-balance text-hero-sm font-black leading-hero tracking-hero text-ivory sm:text-hero-md lg:text-hero-lg xl:text-hero-xl"
          >
            <span className="block">Les jeux sont</span>
            <span className="text-gold-foil block italic">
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

          {/* CTA principal velours bordeaux & mention confidentialité */}
          <motion.div
            variants={heroItemVariants}
            className="mt-9 flex w-full flex-col items-start gap-4 sm:mt-11 sm:flex-row sm:items-center sm:gap-6"
          >
            <motion.button
              type="button"
              onClick={onStart}
              whileHover={{ y: -2 }}
              whileTap={{ y: 2 }}
              transition={{ type: 'spring', stiffness: 450, damping: 26 }}
              className="bg-velvet-gradient shadow-velvet-cta active:shadow-velvet-cta-pressed inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border border-champagne/60 px-9 text-base font-bold text-ivory transition-colors hover:border-champagne-bright focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night sm:w-auto"
            >
              <span>Entrer dans le salon</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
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
                Tirage 100 % local sur cet appareil
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Colonne droite : Éventail 3D interactif « Règles du Salon » */}
        <div
          className="perspective-card relative mx-auto w-full max-w-md py-6 lg:py-0"
          onPointerMove={handleDeckPointerMove}
          onPointerLeave={handleDeckPointerLeave}
        >
          <div ref={cardDeckRef} className="relative">
            {/* Tout l'éventail s'incline d'un bloc sans clipping 3D entre plans */}
            <div ref={cardTiltRef} className="relative">
              {/* Cartes en éventail derrière la carte principale */}
              <div
                ref={cardBackLeftRef}
                aria-hidden="true"
                className="bg-tarot-back bg-artdeco-grid shadow-speakeasy absolute inset-2 z-0 -rotate-6 rounded-card-lg border border-champagne/35 opacity-90"
              />
              <div
                ref={cardBackRightRef}
                aria-hidden="true"
                className="bg-baize-card shadow-speakeasy absolute inset-2 z-0 rotate-5 rounded-card-lg border border-brass-line-strong opacity-80"
              />

              {/* Carte principale vert billard & double cadre laiton */}
              <div className="bg-baize-card shadow-speakeasy-lg relative z-10 overflow-hidden rounded-card-lg border border-champagne/45 p-3 sm:p-4">
                {/* Reflet métallique doré au pointeur */}
                <div
                  ref={cardSheenRef}
                  aria-hidden="true"
                  className="bg-card-sheen pointer-events-none absolute -inset-20 opacity-15 mix-blend-screen"
                />

                <div className="relative z-10 rounded-card border border-brass-line bg-night/35 p-6 sm:p-8">
                  {/* En-tête de carte */}
                  <div className="flex items-center justify-between pb-4">
                    <span className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
                      Règles du cercle
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-serif-display text-lg text-champagne"
                    >
                      ♠
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="bg-brass-divider h-px w-full opacity-60"
                  />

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
                        <span className="font-engraved chip-ring bg-velvet-gradient grid size-9 shrink-0 place-items-center rounded-full border border-champagne/50 text-xs font-bold text-champagne-bright">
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

                  {/* Pied de carte sobre */}
                  <div className="mt-6 flex items-center justify-between border-t border-brass-line pt-4 text-xs font-semibold uppercase tracking-eyebrow text-ivory-dim">
                    <span className="font-engraved">Table Privée</span>
                    <span aria-hidden="true" className="text-champagne/80">
                      ♠ ♦ ♣ ♥
                    </span>
                  </div>
                </div>
              </div>

              {/* Sceau laiton posé avec gravité en bas à droite */}
              <div
                ref={sealRef}
                aria-hidden="true"
                className="bg-brass-gradient shadow-brass-pill absolute -bottom-5 -right-3 z-20 grid size-16 -rotate-6 place-items-center rounded-full border-2 border-night text-night sm:-bottom-6 sm:-right-4 sm:size-18"
              >
                <div className="grid size-12 place-items-center rounded-full border border-night/45 sm:size-14">
                  <span className="font-serif-display text-xl font-black leading-none">
                    ♠
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
