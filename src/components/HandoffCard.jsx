import { motion } from 'motion/react'
import { EASE_OUT_EXPO } from '../motion/presets'

/**
 * Étape de passage de relais anti-spoiler avant l'ouverture de l'enveloppe.
 * Demande au participant de confirmer qu'il tient bien l'appareil.
 */
export default function HandoffCard({ giver, onConfirm, onCancel }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -14, scale: 0.97 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="patch-stitched-dark overflow-hidden rounded-card-lg border-2 border-pine bg-surface shadow-card-sand-lg"
    >
      <div
        aria-hidden="true"
        className="bg-knit-band h-3.5 w-full border-b-2 border-pine"
      />
      <div className="p-6 text-center sm:p-10">
        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl border-2 border-pine bg-gold-tint text-pine">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-8"
          >
            <rect x="6" y="2" width="12" height="20" rx="3" />
            <path d="M10 18h4" />
          </svg>
        </div>

        <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-cranberry">
          Alerte anti-curieux
        </p>

        <h1
          id="reveal-step-title"
          className="font-display mt-2 text-3xl font-bold tracking-hero text-pine sm:text-4xl"
        >
          Passez le téléphone à{' '}
          <span className="text-cranberry">{giver}</span>
        </h1>

        <div className="mt-8 flex flex-col gap-3">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ y: 2 }}
            onClick={onConfirm}
            className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-pine bg-cranberry px-6 py-3.5 text-base font-bold text-surface shadow-cta transition-colors hover:bg-cranberry-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <span>C&apos;est moi ({giver}), j&apos;ouvre mon enveloppe !</span>
          </motion.button>

          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-sm font-bold text-pine/75 transition-colors hover:bg-pine-tint hover:text-pine focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Oups, mauvaise personne · Retour à la liste
          </button>
        </div>
      </div>
    </motion.div>
  )
}
