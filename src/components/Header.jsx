import { motion } from 'motion/react'
import zeroSpoilerIcon from '../assets/figma/46a9a.svg'

/**
 * En-tête commun de l'application Pull Moche Club (Secret Santa).
 * Affiche le logo tricoté et, hors accueil, le badge « 100 % Anti-spoiler ».
 */
export default function Header({ onLogoClick, showZeroSpoiler = false }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 md:px-12 md:py-6"
    >
      <button
        type="button"
        onClick={onLogoClick}
        className="group flex min-h-11 cursor-pointer items-center gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        <motion.span
          whileHover={{ rotate: -8, scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="grid size-10 shrink-0 place-items-center rounded-xl border-2 border-pine bg-cranberry text-surface drop-shadow-brand"
        >
          {/* Icône pull moche de Noël */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-5"
          >
            <path d="M8 4l2 2h4l2-2 4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3z" />
            <path d="M8 13l2-1.5L12 13l2-1.5L16 13" />
            <path d="M8 16.5h8" />
          </svg>
        </motion.span>
        <span className="font-display-wonk text-xl font-bold leading-7 tracking-brand text-pine">
          Pull Moche <span className="text-cranberry">Club</span>
        </span>
      </button>

      {showZeroSpoiler && (
        <div className="flex items-center gap-2 rounded-full border-2 border-dashed border-pine/30 bg-surface/85 px-3 py-1.5">
          <img
            src={zeroSpoilerIcon}
            alt=""
            aria-hidden="true"
            width={16}
            height={16}
            className="size-4 shrink-0"
          />
          <span className="text-xs font-bold uppercase tracking-eyebrow text-pine">
            Zéro spoiler
          </span>
        </div>
      )}
    </motion.header>
  )
}
