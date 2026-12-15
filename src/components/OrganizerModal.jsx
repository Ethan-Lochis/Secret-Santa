import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Modale Organisateur « Livre du Croupier » protégée par une confirmation explicite anti-spoiler.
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-backdrop p-4 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="organizer-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="bg-baize-card shadow-speakeasy-lg w-full max-w-lg rounded-card-lg border border-champagne/50 p-3 sm:p-4"
          >
            <div className="rounded-card border border-brass-line bg-night/45 p-5 sm:p-7">
              {!confirmed ? (
                <div className="text-center">
                  <div className="bg-velvet-gradient chip-ring mx-auto mb-4 grid size-14 place-items-center rounded-full border border-champagne/60 text-champagne-bright">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-6"
                    >
                      <rect x="4" y="11" width="16" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                  </div>

                  <p className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-crimson-alert">
                    Accès organisateur
                  </p>

                  <h2
                    id="organizer-modal-title"
                    className="font-serif-display mt-2 text-2xl font-black tracking-hero text-ivory sm:text-3xl"
                  >
                    Êtes-vous sûr ? Attention aux spoilers
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-ivory-muted sm:text-base">
                    Cette action va dévoiler toutes les combinaisons du tirage
                    en clair à l&apos;écran. Assurez-vous qu&apos;aucun autre
                    joueur ne regarde l&apos;appareil.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
                    <button
                      type="button"
                      onClick={() => setConfirmed(true)}
                      className="bg-velvet-gradient shadow-velvet-cta active:shadow-velvet-cta-pressed inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border border-champagne/55 px-5 py-3 text-sm font-bold text-ivory transition-colors hover:border-champagne-bright focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-baize"
                    >
                      Oui, afficher le récapitulatif
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border border-brass-line-strong px-5 py-3 text-sm font-bold text-ivory transition-colors hover:bg-night/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-baize"
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
                        Livre du croupier
                      </p>
                      <h2
                        id="organizer-modal-title"
                        className="font-serif-display mt-1 text-2xl font-black tracking-hero text-ivory sm:text-3xl"
                      >
                        Qui offre à{' '}
                        <span className="italic text-champagne">qui ?</span>
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={handleClose}
                      aria-label="Fermer le récapitulatif"
                      className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-brass-line-strong text-ivory transition-colors hover:border-champagne hover:bg-night/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        aria-hidden="true"
                        className="size-4.5"
                      >
                        <path d="M18 6L6 18M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div
                    aria-hidden="true"
                    className="bg-brass-divider my-4 h-px w-full opacity-55"
                  />

                  <ul className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                    {pairs.map((pair, idx) => (
                      <motion.li
                        key={pair.giver}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.035 }}
                        className="flex items-center justify-between gap-3 rounded-xl border border-brass-line bg-night/80 px-4 py-3 text-sm sm:text-base"
                      >
                        <span className="font-semibold text-ivory">
                          {pair.giver}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-serif-display text-champagne/75"
                        >
                          →
                        </span>
                        <span className="font-serif-display font-bold italic text-champagne">
                          {pair.receiver}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="bg-brass-gradient shadow-brass-pill mt-6 inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl px-5 py-3 text-sm font-bold text-night transition-all hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-baize"
                  >
                    Masquer le récapitulatif
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
