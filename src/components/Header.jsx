import { motion } from 'motion/react'
import { EASE_OUT_EXPO } from '../motion/presets'
import zeroSpoilerIcon from '../assets/figma/shield-check.svg'

/**
 * En-tête commun de l'application Pull Moche Maximaliste (Secret Santa).
 * Affiche le logo écusson brodé, le badge « 100 % Anti-spoiler » et le switch Guirlande compact à droite du titre.
 */
export default function Header({
  onLogoClick,
  showZeroSpoiler = false,
  lightsOn = true,
  onToggleLights,
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-5 pb-3 pt-2 sm:px-8 md:px-12 md:pb-4 md:pt-3"
    >
      <button
        type="button"
        onClick={onLogoClick}
        className="group flex min-h-11 min-w-0 cursor-pointer items-center gap-2.5 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:gap-3"
      >
        <motion.span
          whileHover={{ rotate: -8, scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="patch-stitched-sm grid size-10 shrink-0 place-items-center rounded-xl border-2 border-pine bg-cranberry text-surface drop-shadow-brand sm:size-11"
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
        <span className="flex min-w-0 flex-col">
          <span className="font-display truncate text-lg font-bold leading-none tracking-brand text-pine sm:text-xl">
            Secret Santa
          </span>
          <span className="mt-0.5 truncate text-xs font-bold uppercase tracking-eyebrow text-cranberry">
            Club Pull Moche
          </span>
        </span>
      </button>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {showZeroSpoiler && (
          <span className="patch-stitched-dark-sm hidden items-center gap-1.5 rounded-full border-2 border-pine bg-gold px-3 py-1 text-xs font-bold uppercase tracking-eyebrow text-pine shadow-gold-pill md:inline-flex">
            <img
              src={zeroSpoilerIcon}
              alt=""
              aria-hidden="true"
              width={14}
              height={14}
              className="size-3.5 shrink-0"
            />
            <span>100 % Anti-spoiler</span>
          </span>
        )}

        {/* Switch Guirlande compact à droite du titre */}
        <motion.button
          type="button"
          onClick={onToggleLights}
          aria-pressed={lightsOn}
          aria-label={lightsOn ? 'Éteindre la guirlande' : 'Allumer la guirlande'}
          whileTap={{ scale: 0.95 }}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-1 py-1 text-xs font-bold text-pine focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
        >
          <span className="hidden uppercase tracking-eyebrow text-pine/80 sm:inline">
            Guirlande
          </span>
          <span
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-pine p-0.5 transition-colors ${
              lightsOn ? 'bg-pine' : 'bg-surface'
            }`}
          >
            <span
              className={`grid size-4 place-items-center rounded-full border border-pine transition-transform ${
                lightsOn
                  ? 'translate-x-5 bg-gold bulb-glow-gold'
                  : 'translate-x-0 bg-sand'
              }`}
            />
          </span>
        </motion.button>
      </div>
    </motion.header>
  )
}
