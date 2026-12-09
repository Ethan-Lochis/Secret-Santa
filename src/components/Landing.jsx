import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'

import decoTopLeft from '../assets/figma/b903d.svg'
import decoBottomRight from '../assets/figma/55c4b.svg'
import ctaArrowIcon from '../assets/figma/23261.svg'
import lockIcon from '../assets/figma/dd74d.svg'
import guideIcon from '../assets/figma/9539c.svg'
import cardBadgeIcon from '../assets/figma/ed025.svg'

const GUIDE_STEPS = [
  { number: '01', label: 'Ajoutez vos lutins' },
  { number: '02', label: 'On mélange les noms' },
  { number: '03', label: 'Chacun découvre son secret' },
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
 * combinant Motion (entrées séquencées & interactions) et GSAP (décors flottants & carte Mode d'emploi).
 */
export default function Landing({ onStart }) {
  const rootRef = useRef(null)
  const decoLeftRef = useRef(null)
  const decoRightRef = useRef(null)
  const cardRef = useRef(null)
  const goldDotRef = useRef(null)
  const cardBadgeRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Flottement doux et continu des icônes décoratives d'arrière-plan
      gsap.to(decoLeftRef.current, {
        y: -14,
        rotation: 11,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(decoRightRef.current, {
        y: 16,
        rotation: -9.5,
        duration: 4.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // Timeline d'entrée de la carte "Mode d'emploi" et de ses 3 étapes
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from(cardRef.current, {
        opacity: 0,
        y: 32,
        rotate: 5,
        scale: 0.95,
        duration: 0.65,
        clearProps: 'transform',
      })
        .from(
          goldDotRef.current,
          {
            scale: 0,
            duration: 0.45,
            ease: 'back.out(1.8)',
          },
          '-=0.4'
        )
        .from(
          '.guide-step-row',
          {
            opacity: 0,
            x: 20,
            duration: 0.4,
            stagger: 0.1,
          },
          '-=0.3'
        )
        .from(
          cardBadgeRef.current,
          {
            scale: 0,
            rotation: -18,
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
      {/* Éléments décoratifs d'arrière-plan */}
      <div
        ref={decoLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-14 top-6 size-[140px] rotate-[7.48deg] opacity-90 sm:-left-10 sm:top-8 sm:size-[180px]"
      >
        <img src={decoTopLeft} alt="" className="size-full object-contain" />
      </div>

      <div
        ref={decoRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-12 size-[160px] -rotate-[6.16deg] opacity-90 sm:-bottom-8 sm:right-4 sm:size-[220px]"
      >
        <img src={decoBottomRight} alt="" className="size-full object-contain" />
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-5 pb-16 pt-6 sm:px-8 sm:pt-10 md:px-12 lg:min-h-[calc(100svh-88px)] lg:grid-cols-[1.35fr_1fr] lg:gap-12 lg:py-12">
        {/* Colonne gauche : Hero */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex max-w-[768px] flex-col items-start"
        >
          {/* Titre principal */}
          <motion.h1
            id="landing-title"
            variants={heroItemVariants}
            className="font-display-wonk text-balance text-[52px] font-black leading-[0.94] tracking-[-0.04em] text-pine sm:text-[76px] lg:text-[88px] xl:text-[96px]"
          >
            <span className="block">Qui gâte</span>
            <span className="block text-cranberry">qui ?</span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            variants={heroItemVariants}
            className="mt-6 max-w-[540px] text-pretty text-[17px] leading-[1.6] text-pine/80 sm:mt-7 sm:text-[20px] sm:leading-[32px]"
          >
            Organisez votre Secret Santa sur un seul écran. Un tirage discret,
            des révélations privées, et aucun papier perdu sous le sapin.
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
              className="inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-cranberry px-7 text-[16px] font-bold text-white shadow-[0px_7px_0px_#861c22] transition-colors hover:bg-[#c52d34] active:shadow-[0px_2px_0px_#861c22] focus:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:w-auto"
            >
              <span>Lancer le tirage</span>
              <img
                src={ctaArrowIcon}
                alt=""
                aria-hidden="true"
                width={19}
                height={19}
                className="size-[19px] shrink-0"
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
              <span className="text-[14px] font-semibold text-pine/80">
                Rien ne quitte cet appareil
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Colonne droite : Carte Mode d'emploi */}
        <div className="relative mx-auto w-full max-w-[448px] pb-6 pt-4 lg:pb-0 lg:pt-0">
          <div
            ref={cardRef}
            className="relative rotate-[2.04deg]"
          >
            {/* Pastille dorée en haut à gauche */}
            <div
              ref={goldDotRef}
              aria-hidden="true"
              className="absolute -left-4 -top-4 z-0 size-16 rounded-full bg-gold sm:-left-5 sm:-top-5 sm:size-20"
            />

            {/* Carte principale vert sapin */}
            <div className="relative z-10 overflow-hidden rounded-[28px] border-2 border-pine bg-pine p-7 shadow-[10px_12px_0px_0px_#d9cdbb] sm:rounded-[32px] sm:p-9 sm:shadow-[14px_16px_0px_0px_#d9cdbb]">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold uppercase tracking-[2.15px] text-gold">
                  Mode d&apos;emploi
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

              <ol className="mt-8 flex flex-col gap-6 sm:mt-10 sm:gap-7">
                {GUIDE_STEPS.map((step, index) => (
                  <li
                    key={step.number}
                    className={`guide-step-row flex items-center gap-5 ${
                      index < GUIDE_STEPS.length - 1
                        ? 'border-b border-white/15 pb-6'
                        : ''
                    }`}
                  >
                    <span className="font-display-wonk tabular-nums text-[26px] font-bold leading-none text-gold sm:text-[30px]">
                      {step.number}
                    </span>
                    <span className="font-display-wonk text-[18px] font-semibold leading-snug text-white sm:text-[20px]">
                      {step.label}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Badge cadeau doré en bas à droite */}
            <div
              ref={cardBadgeRef}
              aria-hidden="true"
              className="absolute -bottom-5 -right-3 z-20 grid size-20 -rotate-[7.12deg] place-items-center rounded-[20px] border-2 border-pine bg-gold drop-shadow-[6px_7px_0px_#173d34] sm:-bottom-6 sm:-right-4 sm:size-24 sm:rounded-[24px]"
            >
              <img
                src={cardBadgeIcon}
                alt=""
                width={43}
                height={43}
                className="size-9 sm:size-[43px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
