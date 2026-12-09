import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'

import brainrotHeroImg from '../assets/brainrot-hero.jpg'
import decoTopLeft from '../assets/figma/b903d.svg'
import ctaArrowIcon from '../assets/figma/23261.svg'
import lockIcon from '../assets/figma/dd74d.svg'
import { BRAINROT_CREW } from '../logic/brainrotCrew'

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
}

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * Écran 1 — Accueil (Landing) — Secret Brainrot (Italian Brainrot Edition).
 * Combine Motion (entrées séquencées & interactions) et GSAP (flocons flottants & carte hero).
 */
export default function Landing({ onStart }) {
  const rootRef = useRef(null)
  const decoLeftRef = useRef(null)
  const cardRef = useRef(null)
  const limeDotRef = useRef(null)
  const cardBadgeRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(decoLeftRef.current, {
        y: -12,
        rotation: 10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from(cardRef.current, {
        opacity: 0,
        y: 34,
        rotate: 6,
        scale: 0.94,
        duration: 0.65,
        clearProps: 'transform',
      })
        .from(
          limeDotRef.current,
          {
            scale: 0,
            duration: 0.45,
            ease: 'back.out(1.8)',
          },
          '-=0.4'
        )
        .from(
          cardBadgeRef.current,
          {
            scale: 0,
            rotation: -20,
            duration: 0.5,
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
      className="relative flex-1 overflow-x-clip"
      aria-labelledby="landing-title"
    >
      {/* Flocon décoratif subtil en arrière-plan */}
      <div
        ref={decoLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-14 top-10 size-36 rotate-6 opacity-35 sm:-left-10 sm:top-12 sm:size-44"
      >
        <img src={decoTopLeft} alt="" className="size-full object-contain" />
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-4 sm:px-8 sm:pt-8 md:px-12 lg:min-h-hero lg:grid-cols-hero lg:gap-12 lg:py-10">
        {/* Colonne gauche : Hero */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex max-w-3xl flex-col items-start"
        >
          {/* Badge édition */}
          <motion.div
            variants={heroItemVariants}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-sand bg-surface px-4 py-1.5 shadow-card-soft"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-3.5 text-pink"
            >
              <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
            </svg>
            <span className="text-xs font-extrabold uppercase tracking-eyebrow text-pink">
              Italian Brainrot Edition
            </span>
          </motion.div>

          {/* Titre principal */}
          <motion.h1
            id="landing-title"
            variants={heroItemVariants}
            className="font-display-brainrot relative text-hero-sm font-black uppercase leading-hero tracking-hero text-ink sm:text-hero-md lg:text-hero-lg xl:text-hero-xl"
          >
            <span className="block">Qui gâte</span>
            <span className="block text-pink">qui, fréro</span>
            <span className="inline-flex flex-wrap items-center gap-3 text-pink">
              <span>?</span>
              <span
                aria-hidden="true"
                className="font-sans inline-block -rotate-3 whitespace-nowrap rounded-full border-2 border-ink bg-lime px-3.5 py-1 text-xs font-black uppercase tracking-eyebrow text-ink shadow-sticker"
              >
                Tralalero Tralala
              </span>
            </span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            variants={heroItemVariants}
            className="mt-6 max-w-subtitle text-pretty text-base font-medium leading-relaxed text-muted sm:mt-7 sm:text-lg sm:leading-8"
          >
            Tralalero surveille le tirage, Ballerina garde les secrets et
            Bombardiro distribue les cadeaux. C&apos;est absurde, mais personne
            ne tombe sur soi-même.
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
              className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-pink px-7 text-base font-bold text-surface shadow-cta transition-colors hover:bg-pink-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:w-auto"
            >
              <span>Lancer la dinguerie</span>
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
                className="size-4 shrink-0 opacity-75"
              />
              <span className="text-sm font-semibold text-muted">
                100% local, 200% brainrot
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Colonne droite : Carte Illustration Italian Brainrot */}
        <div className="relative mx-auto w-full max-w-md pb-8 pt-4 lg:pb-0 lg:pt-0">
          <div ref={cardRef} className="relative rotate-2">
            {/* Pastille acid-lime en haut à gauche */}
            <div
              ref={limeDotRef}
              aria-hidden="true"
              className="absolute -left-4 -top-4 z-0 size-16 rounded-full bg-lime sm:-left-5 sm:-top-5 sm:size-20"
            />

            {/* Carte principale illustrée */}
            <div className="relative z-10 overflow-hidden rounded-card-lg border-3 border-ink bg-surface shadow-card-ink-lg">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-cream-deep">
                <img
                  src={brainrotHeroImg}
                  alt="Ballerina Cappuccina, Bombardiro Crocodilo et Tralalero Tralala fêtant Noël avec des cadeaux"
                  className="size-full object-cover object-center"
                />
              </div>

              <div className="border-t-3 border-ink bg-surface py-3.5 pl-5 pr-36 text-left sm:pl-6 sm:pr-44">
                <p className="font-display-brainrot text-xs font-black uppercase leading-snug tracking-eyebrow text-ink sm:text-sm">
                  Le multivers du cadeau t&apos;attend
                </p>
              </div>
            </div>

            {/* Sticker Bombardiro Approved en bas à droite */}
            <div
              ref={cardBadgeRef}
              aria-hidden="true"
              className="absolute -bottom-7 -right-3 z-20 -rotate-6 rounded-badge border-2 border-ink bg-lime px-4 py-2 shadow-sticker sm:-bottom-8 sm:-right-4 sm:rounded-badge-lg sm:px-5 sm:py-2.5"
            >
              <span className="font-display-brainrot block text-center text-xs font-black uppercase leading-tight tracking-wider text-ink sm:text-sm">
                Bombardiro
                <br />
                Approved
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bandeau La Squadra Brainrot */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 md:px-12">
        <div className="mb-5 flex items-center gap-3">
          <span className="inline-block rounded-full border-2 border-ink bg-lime px-3 py-1 text-xs font-black uppercase tracking-eyebrow text-ink shadow-sticker">
            Le casting officiel
          </span>
          <span className="text-xs font-extrabold uppercase tracking-eyebrow text-muted">
            3 légendes aux commandes du tirage
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BRAINROT_CREW.map((member, index) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.15 + index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className="flex items-center gap-4 rounded-card border-2 border-ink bg-surface p-4 shadow-card-ink"
            >
              <img
                src={member.image}
                alt={member.name}
                width={72}
                height={72}
                className="size-18 shrink-0 rounded-2xl border-2 border-ink bg-cream object-cover"
              />
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-eyebrow text-pink">
                  {member.role}
                </p>
                <h2 className="font-display-brainrot mt-0.5 truncate text-lg font-black uppercase text-ink">
                  {member.name}
                </h2>
                <p className="mt-1 text-xs font-medium leading-relaxed text-muted">
                  {member.tagline}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
