/**
 * Courbes et transitions Motion partagées sur toute l'application.
 */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1]
export const EASE_BACK_OUT = [0.34, 1.56, 0.64, 1]

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 450,
  damping: 28,
}

export const SCREEN_TRANSITION = {
  duration: 0.35,
  ease: EASE_OUT_EXPO,
}
