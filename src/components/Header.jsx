import { motion } from 'motion/react'

/**
 * En-tête commun de l'application Secret Santa — Édition Flash McQueen #95.
 * Affiche le badge #95 et, hors accueil, l'indicateur « 100 % Anti-spoiler ».
 */
export default function Header({ onLogoClick, showZeroSpoiler = false }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8 md:px-12 md:py-5"
    >
      <button
        type="button"
        onClick={onLogoClick}
        className="group flex min-h-11 cursor-pointer items-center gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        <motion.span
          whileHover={{ rotate: -8, scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="grid size-10 shrink-0 place-items-center rounded-xl border-2 border-asphalt bg-mcqueen text-bolt drop-shadow-brand"
        >
          {/* Éclair Racing #95 */}
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="size-5"
          >
            <path d="M13.5 2L4.5 13.5h6.5L9.5 22l10-12h-6.5L13.5 2z" />
          </svg>
        </motion.span>
        <span className="flex items-baseline gap-2">
          <span className="font-display-racing text-xl tracking-brand text-asphalt sm:text-2xl">
            Secret Santa
          </span>
          <span className="font-display-racing rounded-md border border-asphalt bg-bolt px-1.5 py-0.5 text-xs text-asphalt">
            #95
          </span>
        </span>
      </button>

      {showZeroSpoiler && (
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-asphalt bg-surface px-3 py-1 text-xs font-bold uppercase tracking-eyebrow text-asphalt shadow-card-soft">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-3.5 text-mcqueen"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span>Anti-Spoiler</span>
        </span>
      )}
    </motion.header>
  )
}
