import { motion, useReducedMotion } from 'motion/react'

import decoTopLeft from '../assets/figma/b903d.svg'
import decoBottomRight from '../assets/figma/55c4b.svg'
import ctaArrowIcon from '../assets/figma/23261.svg'
import lockIcon from '../assets/figma/dd74d.svg'
import guideIcon from '../assets/figma/9539c.svg'
import cardBadgeIcon from '../assets/figma/ed025.svg'

const GUIDE_STEPS = [
  { number: '01', label: 'Inscrivez tous les participants' },
  { number: '02', label: 'Le système tire au sort les paires' },
  { number: '03', label: 'Chacun reçoit son résultat en secret' },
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
 * Écran 1 — Accueil (Landing) fidèle au design Figma,
 * entièrement animé avec Motion (entrées séquencées, décors flottants & carte Mode d'emploi).
 */
export default function Landing({ onStart }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      className="relative flex flex-1 flex-col justify-center overflow-clip"
      aria-labelledby="landing-title"
    >
      {/* Éléments décoratifs d'arrière-plan */}
      <motion.div
        aria-hidden="true"
        initial={{ rotate: 6, y: 0 }}
        animate={
          shouldReduceMotion
            ? { rotate: 6, y: 0 }
            : { y: [0, -14, 0], rotate: [6, 11, 6] }
        }
        transition={{ duration: 7.6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-14 top-6 size-36 opacity-90 sm:-left-10 sm:top-8 sm:size-44"
      >
        <img src={decoTopLeft} alt="" className="size-full object-contain" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ rotate: -6, y: 0 }}
        animate={
          shouldReduceMotion
            ? { rotate: -6, y: 0 }
            : { y: [0, 16, 0], rotate: [-6, -9.5, -6] }
        }
        transition={{ duration: 8.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-12 -right-12 size-40 opacity-90 sm:-bottom-8 sm:right-4 sm:size-56"
      >
        <img src={decoBottomRight} alt="" className="size-full object-contain" />
      </motion.div>

      {/* Contenu principal */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-6 sm:px-8 sm:py-8 md:px-12 lg:grid-cols-hero lg:gap-12 lg:py-6">
        {/* Colonne gauche : Hero */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex max-w-3xl flex-col items-start"
        >
          {/* Étiquette tissée */}
          <motion.span
            variants={heroItemVariants}
            className="patch-stitched-dark-sm mb-5 inline-flex items-center gap-2.5 rounded-xl border-2 border-pine bg-gold px-4 py-2 text-xs font-bold uppercase tracking-eyebrow text-pine shadow-tag-sand"
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full border border-pine bg-cream"
            />
            <span>Édition Pull Moche 200 %</span>
          </motion.span>

          {/* Titre principal */}
          <motion.h1
            id="landing-title"
            variants={heroItemVariants}
            className="font-display-wonk text-balance text-hero-sm font-bold leading-hero tracking-hero text-pine sm:text-hero-md lg:text-hero-lg xl:text-hero-xl"
          >
            <span className="block">Qui gâte</span>
            <span className="block text-cranberry">qui ?</span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            variants={heroItemVariants}
            className="mt-6 max-w-subtitle text-pretty text-lg leading-relaxed text-pine/85 sm:mt-7 sm:text-xl sm:leading-8"
          >
            Le Secret Santa garanti sans papiers perdus dans la dinde (et
            presque sans chaussettes moches). Un tirage 100 % privé sur un seul
            téléphone !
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
              className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-pine bg-cranberry px-7 text-base font-bold text-surface shadow-cta transition-colors hover:bg-cranberry-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:w-auto"
            >
              <span>Enfiler le pull &amp; tirer</span>
              <img
                src={ctaArrowIcon}
                alt=""
                aria-hidden="true"
                width={19}
                height={19}
                className="size-5 shrink-0"
              />
            </motion.button>

            <div className="flex items-center gap-2 px-1">
              <img
                src={lockIcon}
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
                className="size-4 shrink-0"
              />
              <span className="text-sm font-semibold text-pine/80">
                Zéro fuite de secrets
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Colonne droite : Carte Mode d'emploi */}
        <div className="relative mx-auto w-full max-w-md pb-6 pt-4 lg:pb-0 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 32, rotate: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, rotate: 2, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Pastille dorée en haut à gauche */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.45,
                delay: 0.25,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              aria-hidden="true"
              className="absolute -left-4 -top-4 z-0 size-16 rounded-full bg-gold sm:-left-5 sm:-top-5 sm:size-20"
            />

            {/* Carte principale vert sapin façon écusson brodé sur pull tricoté */}
            <div className="patch-stitched relative z-10 overflow-hidden rounded-card border-2 border-pine bg-pine shadow-card-sand sm:rounded-card-lg sm:shadow-card-sand-lg">
              <div
                aria-hidden="true"
                className="bg-knit-band h-4 w-full border-b-2 border-surface/25"
              />
              <div className="p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-pine-light px-3 py-1 text-xs font-bold uppercase tracking-eyebrow-wide text-gold">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-gold"
                    />
                    Recette du pull moche
                  </span>
                  <img
                    src={guideIcon}
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={24}
                    className="size-6 shrink-0"
                  />
                </div>

                <ol className="mt-7 flex flex-col gap-5 sm:mt-8 sm:gap-6">
                  {GUIDE_STEPS.map((step, index) => (
                    <motion.li
                      key={step.number}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.35 + index * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`flex items-center gap-4 ${index < GUIDE_STEPS.length - 1
                        ? 'border-b-2 border-dashed border-surface/25 pb-5'
                        : ''
                        }`}
                    >
                      <span className="font-display-wonk patch-stitched-dark-sm grid size-11 shrink-0 place-items-center rounded-xl border-2 border-pine bg-gold tabular-nums text-lg font-bold leading-none text-pine shadow-gold-pill sm:size-12 sm:text-xl">
                        {step.number}
                      </span>
                      <span className="font-display-wonk text-lg font-semibold leading-snug text-surface sm:text-xl">
                        {step.label}
                      </span>
                    </motion.li>
                  ))}
                </ol>
              </div>
              <div
                aria-hidden="true"
                className="bg-knit-band h-4 w-full border-t-2 border-surface/25"
              />
            </div>

            {/* Badge cadeau doré en bas à droite */}
            <motion.div
              initial={{ scale: 0, rotate: -18 }}
              animate={{ scale: 1, rotate: -6 }}
              transition={{
                duration: 0.5,
                delay: 0.55,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              aria-hidden="true"
              className="patch-stitched-dark-sm absolute -bottom-5 -right-3 z-20 grid size-20 place-items-center rounded-badge border-2 border-pine bg-gold drop-shadow-badge sm:-bottom-6 sm:-right-4 sm:size-24 sm:rounded-badge-lg"
            >
              <img
                src={cardBadgeIcon}
                alt=""
                width={43}
                height={43}
                className="size-9 sm:size-11"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
