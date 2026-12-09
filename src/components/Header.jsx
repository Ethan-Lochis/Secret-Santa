import { motion } from 'motion/react'
import brandIcon from '../assets/figma/8b13b.svg'
import zeroSpoilerIcon from '../assets/figma/46a9a.svg'

/**
 * En-tête commun de l'application Secret Santa.
 * Affiche le logo festif et le badge "Zéro spoiler".
 */
export default function Header({ onLogoClick }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 py-5 sm:px-8 md:px-12 md:py-6"
    >
      <button
        type="button"
        onClick={onLogoClick}
        className="group flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        <motion.span
          whileHover={{ rotate: -6, scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="grid size-9 shrink-0 place-items-center rounded-xl bg-cranberry drop-shadow-[0px_5px_0px_#861c22]"
        >
          <img
            src={brandIcon}
            alt=""
            aria-hidden="true"
            width={18}
            height={18}
            className="size-[18px]"
          />
        </motion.span>
        <span className="font-display-wonk text-[20px] font-bold leading-[28px] tracking-[-0.6px] text-pine">
          Secret <span className="text-cranberry">Santa</span>
        </span>
      </button>
    </motion.header>
  )
}
