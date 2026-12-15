import { motion, useReducedMotion } from 'motion/react'

const SNOWFLAKES = [
  { id: 0, sizeClass: 'size-4.5', opacity: 0.55, duration: 14, delay: 0, drift: 18, offsetX: -12 },
  { id: 1, sizeClass: 'size-6', opacity: 0.75, duration: 11, delay: 1.4, drift: -22, offsetX: 16 },
  { id: 2, sizeClass: 'size-3.5', opacity: 0.45, duration: 16, delay: 3.1, drift: 14, offsetX: -8 },
  { id: 3, sizeClass: 'size-5.5', opacity: 0.65, duration: 12, delay: 0.6, drift: -16, offsetX: 20 },
  { id: 4, sizeClass: 'size-4', opacity: 0.5, duration: 15, delay: 4.5, drift: 22, offsetX: -18 },
  { id: 5, sizeClass: 'size-6.5', opacity: 0.7, duration: 10.5, delay: 2.2, drift: -18, offsetX: 10 },
  { id: 6, sizeClass: 'size-3.5', opacity: 0.45, duration: 17, delay: 5.8, drift: 16, offsetX: -14 },
  { id: 7, sizeClass: 'size-5', opacity: 0.6, duration: 13, delay: 1.1, drift: -20, offsetX: 14 },
  { id: 8, sizeClass: 'size-6', opacity: 0.75, duration: 11.5, delay: 3.7, drift: 20, offsetX: -10 },
  { id: 9, sizeClass: 'size-3.5', opacity: 0.45, duration: 16.5, delay: 6.4, drift: -14, offsetX: 18 },
  { id: 10, sizeClass: 'size-5.5', opacity: 0.65, duration: 12.5, delay: 2.8, drift: 18, offsetX: -16 },
  { id: 11, sizeClass: 'size-4.5', opacity: 0.55, duration: 14.5, delay: 0.3, drift: -16, offsetX: 12 },
  { id: 12, sizeClass: 'size-6', opacity: 0.7, duration: 10.5, delay: 5.1, drift: 24, offsetX: -14 },
  { id: 13, sizeClass: 'size-4', opacity: 0.5, duration: 15.5, delay: 1.9, drift: -22, offsetX: 16 },
  { id: 14, sizeClass: 'size-5', opacity: 0.6, duration: 13.5, delay: 4.1, drift: 16, offsetX: -10 },
  { id: 15, sizeClass: 'size-6.5', opacity: 0.65, duration: 11, delay: 7.2, drift: -18, offsetX: 8 },
]

/**
 * Chute de flocons décorative pilotée par Motion, avec délais positifs,
 * fondu d'entrée/sortie et décalages horizontaux organiques (sans styles inline).
 */
export default function Snowfall() {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex justify-around overflow-hidden"
    >
      {SNOWFLAKES.map((flake) => (
        <motion.span
          key={flake.id}
          initial={{ y: '-8vh', x: flake.offsetX, rotate: 0, opacity: 0 }}
          animate={{
            y: ['-8vh', '50vh', '108vh'],
            x: [flake.offsetX, flake.offsetX + flake.drift, flake.offsetX - flake.drift * 0.6],
            rotate: [0, 180, 360],
            opacity: [0, flake.opacity, flake.opacity, 0],
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'linear',
            opacity: {
              duration: flake.duration,
              delay: flake.delay,
              repeat: Infinity,
              times: [0, 0.08, 0.9, 1],
              ease: 'linear',
            },
          }}
          className={`snowflake-mask shrink-0 bg-snow-flake ${flake.sizeClass}`}
        />
      ))}
    </div>
  )
}
