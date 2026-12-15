import { motion, useReducedMotion } from 'motion/react'

/**
 * Élément décoratif flottant animé par Motion, respectant prefers-reduced-motion.
 */
export default function FloatingDeco({
  src,
  className,
  baseRotate = 0,
  targetRotate = 0,
  driftY = -12,
  duration = 8,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      initial={{ rotate: baseRotate, y: 0 }}
      animate={
        shouldReduceMotion
          ? { rotate: baseRotate, y: 0 }
          : { y: [0, driftY, 0], rotate: [baseRotate, targetRotate, baseRotate] }
      }
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none absolute opacity-90 ${className}`}
    >
      <img src={src} alt="" className="size-full object-contain" />
    </motion.div>
  )
}
