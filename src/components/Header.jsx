import { motion } from 'motion/react'
import brandIcon from '../assets/figma/8b13b.svg'
import zeroSpoilerIcon from '../assets/figma/46a9a.svg'

/**
 * En-tête commun de l'application Secret Brainrot.
 * Affiche le logo SECRET BRAINROT et le badge « BRAINROT, MAIS ZÉRO SPOILER ».
 */
export default function Header({ onLogoClick }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8 md:px-12 md:py-6"
    >
      <button
        type="button"
        onClick={onLogoClick}
        className="group flex min-h-11 cursor-pointer items-center gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        <motion.span
          whileHover={{ rotate: -6, scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="grid size-9 shrink-0 place-items-center rounded-xl bg-pink drop-shadow-brand"
        >
          <img
            src={brandIcon}
            alt=""
            aria-hidden="true"
            width={18}
            height={18}
            className="size-4.5"
          />
        </motion.span>
        <span className="font-display-brainrot text-lg font-black uppercase leading-none tracking-brand text-ink sm:text-xl">
          Secret <span className="text-pink">Brainrot</span>
        </span>
      </button>

      <div className="flex items-center gap-2">
        <img
          src={zeroSpoilerIcon}
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          className="size-4 shrink-0 opacity-70"
        />
        <span className="hidden text-xs font-bold uppercase tracking-eyebrow text-muted sm:inline">
          Brainrot, mais zéro spoiler
        </span>
        <span className="text-xs font-bold uppercase tracking-eyebrow text-muted sm:hidden">
          Zéro spoiler
        </span>
      </div>
    </motion.header>
  )
}
