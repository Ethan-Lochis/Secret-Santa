import { motion } from 'motion/react'

const STEP_LABELS = {
  participants: 'I · La Table',
  draw: 'II · La Donne',
}

/**
 * En-tête sobre du Casino Clandestin du Pôle Nord.
 * Emblème pique gravé, étape courante et témoin discret « Zéro spoiler ».
 */
export default function Header({
  currentScreen = 'landing',
  onLogoClick,
  showZeroSpoiler = false,
}) {
  const stepLabel = STEP_LABELS[currentScreen]

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 w-full"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 md:px-12 md:py-5">
        <button
          type="button"
          onClick={onLogoClick}
          className="group flex min-h-11 cursor-pointer items-center gap-3.5 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
        >
          <motion.span
            whileHover={{ rotate: -6, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="bg-velvet-gradient chip-ring grid size-10 shrink-0 place-items-center rounded-full border border-champagne/60 text-champagne"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="size-4.5"
            >
              <path d="M12 2.5C12 2.5 5 9.2 5 13.7a4.2 4.2 0 0 0 6.1 3.7c-.2 1.5-.8 2.8-2 3.6h5.8c-1.2-.8-1.8-2.1-2-3.6a4.2 4.2 0 0 0 6.1-3.7C19 9.2 12 2.5 12 2.5z" />
            </svg>
          </motion.span>
          <div className="flex flex-col">
            <span className="font-serif-display text-xl font-black leading-none tracking-brand text-ivory sm:text-2xl">
              Secret <span className="italic text-champagne">Santa</span>
            </span>
            <span className="font-engraved mt-1 text-xs font-semibold uppercase tracking-eyebrow text-ivory-dim">
              Salon Privé
            </span>
          </div>
        </button>

        <div className="flex items-center gap-3">
          {stepLabel && (
            <span className="font-engraved hidden text-xs font-semibold uppercase tracking-eyebrow text-ivory-dim sm:inline">
              {stepLabel}
            </span>
          )}

          {showZeroSpoiler && (
            <div className="bg-obsidian-surface inline-flex items-center gap-2 rounded-full border border-brass-line-strong px-3.5 py-1.5">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-3.5 shrink-0 text-champagne"
              >
                <rect x="4" y="9" width="12" height="8" rx="2" />
                <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
              </svg>
              <span className="font-engraved text-xs font-semibold uppercase tracking-eyebrow text-champagne">
                Zéro spoiler
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Filet laiton discret sous l'en-tête */}
      <div
        aria-hidden="true"
        className="bg-brass-divider mx-auto h-px w-full max-w-7xl opacity-40"
      />
    </motion.header>
  )
}
