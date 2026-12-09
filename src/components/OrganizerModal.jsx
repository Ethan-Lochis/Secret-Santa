import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BRAINROT_CREW } from '../logic/brainrotCrew'

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Modale Organisateur protégée par une confirmation explicite anti-spoiler.
 * Permet d'afficher toutes les paires du tirage uniquement après validation.
 */
export default function OrganizerModal({ isOpen, pairs, onClose }) {
  const [confirmed, setConfirmed] = useState(false)
  const dialogRef = useRef(null)
  const previousFocusRef = useRef(null)

  const handleClose = useCallback(() => {
    setConfirmed(false)
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return undefined

    previousFocusRef.current = document.activeElement

    const focusTimer = window.setTimeout(() => {
      const focusables = dialogRef.current?.querySelectorAll(FOCUSABLE_SELECTOR)
      if (focusables && focusables.length > 0) {
        focusables[0].focus()
      } else {
        dialogRef.current?.focus()
      }
    }, 20)

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        handleClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusables = Array.from(
        dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
      )
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen, handleClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-backdrop p-4 backdrop-blur-xs"
          onClick={handleClose}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="organizer-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg rounded-card-lg border-3 border-ink bg-surface p-6 shadow-card-ink-lg sm:p-8"
          >
            {!confirmed ? (
              <div className="text-center">
                <div className="mx-auto mb-4 grid size-20 place-items-center overflow-hidden rounded-2xl border-2 border-ink bg-lime shadow-sticker">
                  <img
                    src={BRAINROT_CREW[0].image}
                    alt={BRAINROT_CREW[0].name}
                    width={80}
                    height={80}
                    className="size-full object-cover"
                  />
                </div>

                <p className="text-xs font-extrabold uppercase tracking-eyebrow-wide text-pink">
                  Tralalero te surveille
                </p>

                <h2
                  id="organizer-modal-title"
                  className="font-display-brainrot mt-2 text-2xl font-black uppercase tracking-hero text-ink sm:text-3xl"
                >
                  Êtes-vous sûr ? Attention aux spoilers
                </h2>

                <p className="mt-3 text-sm font-medium leading-relaxed text-muted sm:text-base">
                  Cette action va afficher toutes les combinaisons du tirage en
                  clair à l&apos;écran. Assure-toi qu&apos;aucun autre
                  participant ne regarde le téléphone.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
                  <button
                    type="button"
                    onClick={() => setConfirmed(true)}
                    className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl bg-pink px-5 py-3 text-sm font-bold text-surface shadow-cta transition-colors hover:bg-pink-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    Oui, afficher le récapitulatif
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-ink px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-ink-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-eyebrow-wide text-pink">
                      Récapitulatif complet
                    </p>
                    <h2
                      id="organizer-modal-title"
                      className="font-display-brainrot mt-1 text-2xl font-black uppercase tracking-hero text-ink sm:text-3xl"
                    >
                      Qui gâte qui, fréro ?
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Fermer le récapitulatif"
                    className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      aria-hidden="true"
                      className="size-4.5"
                    >
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <ul className="mt-5 max-h-72 space-y-2.5 overflow-y-auto pr-1">
                  {pairs.map((pair) => (
                    <li
                      key={pair.giver}
                      className="flex items-center justify-between gap-3 rounded-xl border-2 border-ink bg-cream px-4 py-3 text-sm sm:text-base"
                    >
                      <span className="font-bold text-ink">{pair.giver}</span>
                      <span
                        aria-hidden="true"
                        className="font-black text-pink"
                      >
                        →
                      </span>
                      <span className="font-display-brainrot font-black uppercase text-pink">
                        {pair.receiver}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl border-2 border-ink bg-lime px-5 py-3 text-sm font-black uppercase tracking-wide text-ink shadow-sticker transition-colors hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    Refermer et masquer
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
