import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE_OUT_EXPO } from '../motion/presets'

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Contenu interne monté uniquement lorsque la modale est ouverte :
 * le cycle de vie garantit que `confirmed` repart toujours à `false` à chaque ouverture
 * (aucune fuite anti-spoiler possible même si le parent ferme la modale directement).
 */
function OrganizerModalContent({ pairs, onClose }) {
  const [confirmed, setConfirmed] = useState(false)
  const dialogRef = useRef(null)

  // Gestion du focus trap, de la touche Échap et du verrouillage du scroll arrière-plan
  useEffect(() => {
    const previousFocus = document.activeElement
    document.body.classList.add('overflow-hidden')

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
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
      document.body.classList.remove('overflow-hidden')
      window.removeEventListener('keydown', handleKeyDown)
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus()
      }
    }
  }, [onClose])

  // Place le focus sur le premier élément interactif à l'ouverture ET après bascule vers le récapitulatif
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const focusables = dialogRef.current?.querySelectorAll(FOCUSABLE_SELECTOR)
      if (focusables && focusables.length > 0) {
        focusables[0].focus()
      } else {
        dialogRef.current?.focus()
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [confirmed])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-backdrop p-4 backdrop-blur-xs"
      onClick={onClose}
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
        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
        onClick={(event) => event.stopPropagation()}
        className="patch-stitched-dark w-full max-w-lg overflow-hidden rounded-card-lg border-2 border-pine bg-surface shadow-card-sand-lg"
      >
        <div
          aria-hidden="true"
          className="bg-knit-ribbon h-3 w-full border-b-2 border-pine"
        />
        <div className="p-6 sm:p-8">
          {!confirmed ? (
            <div className="text-center">
              <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl border-2 border-pine bg-gold-tint text-cranberry">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="size-7"
                >
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>

              <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-cranberry">
                Vue organisateur
              </p>

              <h2
                id="organizer-modal-title"
                className="font-display mt-2 text-2xl font-black tracking-hero text-pine sm:text-3xl"
              >
                Êtes-vous sûr ? Attention aux spoilers
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-pine/80 sm:text-base">
                Toutes les combinaisons du tirage vont s&apos;afficher en clair.
                Si Tonton lorgne sur l&apos;écran, la magie du pull moche fond
                comme neige au soleil !
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-pine bg-cranberry px-5 py-3 text-sm font-bold text-surface shadow-cta transition-colors hover:bg-cranberry-hover active:shadow-cta-pressed focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  Oui, j&apos;assume les spoilers
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-pine px-5 py-3 text-sm font-bold text-pine transition-colors hover:bg-pine-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  Annuler
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-cranberry">
                    Récapitulatif complet
                  </p>
                  <h2
                    id="organizer-modal-title"
                    className="font-display mt-1 text-2xl font-bold tracking-hero text-pine sm:text-3xl"
                  >
                    Le tableau des pulls moches
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer le récapitulatif"
                  className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl border-2 border-pine text-pine transition-colors hover:bg-pine hover:text-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry"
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
                    className="flex items-center justify-between gap-3 rounded-xl border-2 border-pine/15 bg-cream px-4 py-3 text-sm sm:text-base"
                  >
                    <span className="font-bold text-pine">{pair.giver}</span>
                    <span aria-hidden="true" className="font-bold text-cranberry">
                      →
                    </span>
                    <span className="font-display font-bold text-cranberry">
                      {pair.receiver}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-pine px-5 py-3 text-sm font-bold text-surface transition-colors hover:bg-pine-light focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                Masquer le récapitulatif
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

/**
 * Modale Organisateur protégée par une confirmation explicite anti-spoiler.
 * Permet d'afficher toutes les paires du tirage uniquement après validation.
 */
export default function OrganizerModal({ isOpen, pairs, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && <OrganizerModalContent pairs={pairs} onClose={onClose} />}
    </AnimatePresence>
  )
}
