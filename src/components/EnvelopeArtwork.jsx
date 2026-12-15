import { AnimatePresence, motion } from 'motion/react'
import SparkleIcon from './SparkleIcon'
import { EASE_OUT_EXPO } from '../motion/presets'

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

/**
 * Rabat supérieur 3D articulé (face extérieure bordeaux + doublure intérieure).
 */
export function EnvelopeFlap({ isOpen, delay }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ rotateX: 0, zIndex: 40 }}
      animate={{
        rotateX: isOpen ? 180 : 0,
        zIndex: isOpen ? 10 : 40,
      }}
      transition={{
        rotateX: { duration: 0.54, delay, ease: [0.4, 0, 0.2, 1] },
        zIndex: { delay: isOpen ? delay + 0.26 : 0, duration: 0 },
      }}
      className="origin-top-flap preserve-3d pointer-events-none absolute inset-x-0 top-0 h-32 sm:h-36"
    >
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
  )
}

/**
 * Poche avant de l'enveloppe avec plis SVG et galon tricoté.
 */
export function EnvelopePocket() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-b-card border-x-2 border-b-2 border-pine"
    >
      <svg viewBox="0 0 400 220" preserveAspectRatio="none" className="size-full">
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
        <path
          d="M 0 220 L 188 106 Q 200 98 212 106 L 400 220 Z"
          className="fill-surface stroke-pine"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <div className="bg-knit-ribbon absolute inset-x-0 bottom-0 h-4 border-t-2 border-pine" />
    </div>
  )
}

/**
 * Cachet de cire doré cliquable et ses éclats scintillants à l'ouverture.
 */
export function WaxSeal({ isOpen, shouldReduceMotion, onBreak }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-32 z-50 -translate-x-1/2 -translate-y-1/2 sm:top-36"
      >
        {isOpen &&
          !shouldReduceMotion &&
          BURST_PARTICLES.map((particle, idx) => {
            const rad = (particle.angle * Math.PI) / 180
            const tx = Math.cos(rad) * particle.dist
            const ty = Math.sin(rad) * particle.dist

            return (
              <motion.span
                key={particle.id}
                initial={{ x: 0, y: 0, scale: 0.25, opacity: 1, rotate: 0 }}
                animate={{
                  x: tx,
                  y: ty,
                  scale: 1.05,
                  opacity: 0,
                  rotate: idx % 2 === 0 ? 140 : -140,
                }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                className={`absolute -left-2 -top-2 ${particle.colorClass}`}
              >
                <SparkleIcon className={particle.sizeClass} />
              </motion.span>
            )
          })}
      </div>

      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            onClick={onBreak}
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
            <SparkleIcon className="size-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
