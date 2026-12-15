import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import EnvelopeReveal from './EnvelopeReveal'
import OrganizerModal from './OrganizerModal'
import { EASE_OUT_EXPO } from '../motion/presets'
import backArrowIcon from '../assets/figma/arrow-left.svg'

/**
 * Écran 3 — Tirage & Révélation Anti-Spoiler (Pass & Play).
 * Chaque participant clique sur son prénom, valide son identité en prenant le téléphone,
 * puis découvre son destinataire dans une enveloppe animée avant de masquer le résultat.
 */
export default function DrawReveal({
  pairs,
  revealedGivers,
  onMarkRevealed,
  onRedraw,
  onBackToParticipants,
}) {
  const [selectedGiver, setSelectedGiver] = useState(null)
  const [isOrganizerOpen, setIsOrganizerOpen] = useState(false)
  const [confirmingRedraw, setConfirmingRedraw] = useState(false)

  const revealedSet = useMemo(
    () => new Set(revealedGivers),
    [revealedGivers]
  )

  const activePair = useMemo(
    () => pairs.find((pair) => pair.giver === selectedGiver) ?? null,
    [pairs, selectedGiver]
  )

  const totalCount = pairs.length
  const revealedCount = revealedGivers.length
  const allRevealed = totalCount > 0 && revealedCount >= totalCount

  function handleRevealComplete() {
    if (activePair) {
      onMarkRevealed(activePair.giver)
    }
    setSelectedGiver(null)
  }

  function handleRedrawRequest() {
    if (revealedCount > 0 && !confirmingRedraw) {
      setConfirmingRedraw(true)
      return
    }
    setConfirmingRedraw(false)
    onRedraw()
  }

  return (
    <section
      className="relative flex flex-1 flex-col overflow-clip"
      aria-labelledby={activePair ? 'reveal-step-title' : 'draw-reveal-title'}
    >
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-10 pt-2 sm:px-8 sm:pt-4 md:px-12">
        {/* Barre supérieure : Retour aux participants (masqué pendant un reveal actif pour éviter toute distraction) */}
        {!activePair && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            <button
              type="button"
              onClick={onBackToParticipants}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 py-2 text-sm font-bold text-pine/70 transition-colors hover:text-pine focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <img
                src={backArrowIcon}
                alt=""
                aria-hidden="true"
                width={17}
                height={17}
                className="size-4.5 shrink-0"
              />
              <span>Modifier les participants</span>
            </button>

            {confirmingRedraw ? (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleRedrawRequest}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-pine bg-cranberry px-4 py-2 text-xs font-bold uppercase tracking-eyebrow text-surface transition-colors hover:bg-cranberry-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  <span>Confirmer le nouveau tirage</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingRedraw(false)}
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border-2 border-pine bg-surface px-3 py-2 text-xs font-bold uppercase tracking-eyebrow text-pine transition-colors hover:bg-pine-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  <span>Annuler</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleRedrawRequest}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-pine bg-surface px-4 py-2 text-xs font-bold uppercase tracking-eyebrow text-pine transition-colors hover:bg-pine hover:text-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                <span>Re-secouer la hotte</span>
              </button>
            )}
          </div>
        )}

        <AnimatePresence mode="wait">
          {activePair ? (
            <motion.div
              key={`reveal-${activePair.giver}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="py-4"
            >
              <EnvelopeReveal
                giver={activePair.giver}
                receiver={activePair.receiver}
                onCancel={() => setSelectedGiver(null)}
                onComplete={handleRevealComplete}
              />
            </motion.div>
          ) : (
            <motion.div
              key="participant-picker"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            >
              {/* En-tête + progression */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-cranberry">
                    Étape 2 sur 2 · Passe le téléphone !
                  </p>
                  <h1
                    id="draw-reveal-title"
                    className="font-display mt-2 text-4xl font-bold leading-none tracking-hero text-pine sm:text-5xl md:text-6xl"
                  >
                    {allRevealed
                      ? 'Toute la tribu est briefée !'
                      : 'À qui le tour ?'}
                  </h1>
                  <p className="mt-3 max-w-xl text-base text-pine/80">
                    {allRevealed
                      ? 'Chacun connaît sa cible secrète. À vos papiers cadeaux (et pas que des chaussettes) !'
                      : 'Faites tourner le téléphone autour de la table : chacun clique sur son prénom pour ouvrir son enveloppe.'}
                  </p>
                </div>

                <div className="patch-stitched-dark-sm inline-flex shrink-0 items-center gap-2.5 self-start rounded-xl border-2 border-pine bg-gold px-4 py-2 text-sm font-bold text-pine shadow-tag-sand sm:self-end">
                  <span className="size-2.5 rounded-full border border-pine bg-cranberry" />
                  <span>
                    {revealedCount} / {totalCount} révélations
                  </span>
                </div>
              </div>

              {/* Bannière de fin lorsque tout le monde a vu son tirage */}
              {allRevealed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="patch-stitched-dark mt-6 overflow-hidden rounded-card border-2 border-pine bg-gold-tint p-5 text-pine shadow-card-sand"
                >
                  <p className="font-display text-xl font-bold">
                    Champagne (ou chocolat chaud), mission accomplie !
                  </p>
                  <p className="mt-1 text-sm text-pine/85">
                    Un petit trou de mémoire après la bûche ? On peut toujours
                    recliquer sur son prénom ci-dessous ou consulter la vue
                    organisateur protégée.
                  </p>
                </motion.div>
              )}

              {/* Grille des participants */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {pairs.map((pair, index) => {
                  const isRevealed = revealedSet.has(pair.giver)

                  return (
                    <motion.button
                      key={pair.giver}
                      type="button"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: Math.min(index * 0.04, 0.35),
                      }}
                      whileHover={{ y: -3 }}
                      whileTap={{ y: 1 }}
                      onClick={() => setSelectedGiver(pair.giver)}
                      className={
                        isRevealed
                          ? 'patch-stitched-dark-sm group flex min-h-24 cursor-pointer flex-col justify-between rounded-card border-2 border-pine/40 bg-cream-deep p-5 text-left transition-colors hover:border-pine hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
                          : 'patch-stitched-dark group flex min-h-24 cursor-pointer flex-col justify-between rounded-card border-2 border-pine bg-surface p-5 text-left shadow-card-sand transition-colors hover:border-cranberry focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
                      }
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={
                            isRevealed
                              ? 'font-display break-words text-2xl font-bold text-pine/70 group-hover:text-pine'
                              : 'font-display break-words text-2xl font-bold text-pine'
                          }
                        >
                          {pair.giver}
                        </span>

                        {isRevealed ? (
                          <span className="shrink-0 rounded-full border border-pine/25 bg-surface px-2.5 py-0.5 text-xs font-bold text-pine/75">
                            Vu ✓
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="grid size-8 shrink-0 place-items-center rounded-xl bg-cranberry text-surface transition-transform group-hover:scale-105"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="size-4"
                            >
                              <rect x="3" y="5" width="18" height="14" rx="2" />
                              <path d="M3 7l9 6 9-6" />
                            </svg>
                          </span>
                        )}
                      </div>

                      <span className="mt-3 text-xs font-bold uppercase tracking-eyebrow text-cranberry">
                        {isRevealed
                          ? 'Revoir mon enveloppe'
                          : 'Ouvrir mon enveloppe →'}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              {/* Vue Organisateur protégée */}
              <div className="mt-12 flex flex-col items-center border-t-2 border-pine/10 pt-8 text-center">
                <p className="text-xs font-bold uppercase tracking-eyebrow text-pine/75">
                  Mode organisateur
                </p>
                <button
                  type="button"
                  onClick={() => setIsOrganizerOpen(true)}
                  className="mt-3 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-pine bg-surface px-5 py-2.5 text-sm font-bold text-pine shadow-card-soft transition-colors hover:bg-pine hover:text-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  <span>Voir le récapitulatif complet</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <OrganizerModal
        isOpen={isOrganizerOpen}
        pairs={pairs}
        onClose={() => setIsOrganizerOpen(false)}
      />
    </section>
  )
}
