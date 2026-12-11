import { motion } from 'motion/react'

/**
 * En-tête commun du Casino Clandestin du Pôle Nord.
 * Affiche l'emblème en laiton doré et, hors accueil, le témoin lumineux « Zéro spoiler ».
 */
export default function Header({ onLogoClick, showZeroSpoiler = false }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 md:px-12 md:py-6"
    >
      <button
        type="button"
        onClick={onLogoClick}
        className="group flex min-h-11 cursor-pointer items-center gap-3.5 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
      >
        <motion.span
          whileHover={{ rotate: -8, scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="bg-velvet-gradient shadow-speakeasy grid size-10 shrink-0 place-items-center rounded-xl border border-champagne/50 text-champagne"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="size-5"
          >
            <path d="M12 2.5C12 2.5 5 9.2 5 13.7a4.2 4.2 0 0 0 6.1 3.7c-.2 1.5-.8 2.8-2 3.6h5.8c-1.2-.8-1.8-2.1-2-3.6a4.2 4.2 0 0 0 6.1-3.7C19 9.2 12 2.5 12 2.5z" />
          </svg>
        </motion.span>
        <div className="flex flex-col">
          <span className="font-serif-display text-xl font-bold leading-none tracking-brand text-ivory sm:text-2xl">
            Secret <span className="italic text-champagne">Santa</span>
          </span>
          <span className="mt-1 text-xs font-semibold uppercase tracking-eyebrow text-ivory-dim">
            Pôle Nord · Salon Privé
          </span>
        </div>
      </button>

      {showZeroSpoiler && (
        <div className="inline-flex items-center gap-2.5 rounded-full border border-brass-line bg-baize/85 px-3.5 py-1.5 backdrop-blur-xs">
          <span
            aria-hidden="true"
            className="shadow-neon-dot size-2 rounded-full bg-neon-ruby"
          />
          <span className="text-xs font-semibold uppercase tracking-eyebrow text-champagne">
            Zéro spoiler
          </span>
        </div>
      )}
    </motion.header>
  )
}
