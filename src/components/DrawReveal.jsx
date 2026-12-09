import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import EnvelopeReveal from './EnvelopeReveal'
import OrganizerModal from './OrganizerModal'
import backArrowIcon from '../assets/figma/64f80.svg'
import { getCrewMemberForIndex } from '../logic/brainrotCrew'

/**
 * Écran 3 — Tirage & Révélation Anti-Spoiler (Pass & Play — Secret Brainrot).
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

  return (
    <section
      className="relative flex-1 overflow-x-clip"
      aria-labelledby={activePair ? 'reveal-step-title' : 'draw-reveal-title'}
    >
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-20 pt-4 sm:px-8 sm:pt-8 md:px-12">
        {/* Barre supérieure : Retour aux participants (masqué pendant un reveal actif) */}
        {!activePair && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            <button
              type="button"
              onClick={onBackToParticipants}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 py-2 text-sm font-bold text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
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

            <button
              type="button"
              onClick={onRedraw}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-ink bg-surface px-4 py-2 text-xs font-extrabold uppercase tracking-eyebrow text-ink shadow-card-soft transition-colors hover:bg-ink hover:text-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <span>Relancer le tirage</span>
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {activePair ? (
            <motion.div
              key={`reveal-${activePair.giver}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* En-tête + progression */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-eyebrow-wide text-pink">
                    Étape 2 sur 2 · Pass &amp; Play
                  </p>
                  <h1
                    id="draw-reveal-title"
                    className="font-display-brainrot mt-2 text-4xl font-black uppercase leading-none tracking-hero text-ink sm:text-5xl md:text-6xl"
                  >
                    {allRevealed ? (
                      <>
                        Tout le monde est <span className="text-pink">prêt</span> !
                      </>
                    ) : (
                      <>
                        À qui le <span className="text-pink">tour</span> ?
                      </>
                    )}
                  </h1>
                  <p className="mt-3 max-w-xl text-base font-medium text-muted">
                    {allRevealed
                      ? 'Chaque brainrot a découvert sa cible secrète. Joyeux chaos !'
                      : 'Fais tourner le téléphone : chacun clique sur son prénom pour ouvrir son dossier secret sans spoiler.'}
                  </p>
                </div>

                <div className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border-2 border-ink bg-lime px-4 py-2 text-sm font-black text-ink shadow-sticker sm:self-end">
                  <span className="size-2.5 rounded-full bg-pink" />
                  <span className="tabular-nums">
                    {revealedCount} / {totalCount} révélations
                  </span>
                </div>
              </div>

              {/* Bannière de fin lorsque tout le monde a vu son tirage */}
              {allRevealed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 rounded-card border-3 border-ink bg-lime-tint p-5 text-ink shadow-card-ink"
                >
                  <p className="font-display-brainrot text-xl font-black uppercase">
                    Bombardiro Approved — Mission accomplie !
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink/85">
                    Si quelqu&apos;un a un trou de mémoire, il peut encore
                    cliquer sur son prénom ci-dessous ou l&apos;organisateur
                    peut consulter le récapitulatif protégé.
                  </p>
                </motion.div>
              )}

              {/* Grille des participants */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {pairs.map((pair, index) => {
                  const isRevealed = revealedSet.has(pair.giver)
                  const mascot = getCrewMemberForIndex(index)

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
                          ? 'group flex min-h-24 cursor-pointer flex-col justify-between rounded-card border-2 border-ink/35 bg-cream-deep p-5 text-left transition-colors hover:border-ink hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
                          : 'group flex min-h-24 cursor-pointer flex-col justify-between rounded-card border-2 border-ink bg-surface p-5 text-left shadow-card-ink transition-colors hover:border-pink focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
                      }
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={mascot.image}
                            alt=""
                            aria-hidden="true"
                            width={40}
                            height={40}
                            className={`size-10 shrink-0 rounded-xl border-2 border-ink object-cover ${
                              isRevealed ? 'opacity-65 grayscale' : 'bg-cream'
                            }`}
                          />
                          <span
                            className={
                              isRevealed
                                ? 'font-display-brainrot break-words text-xl font-black text-muted group-hover:text-ink'
                                : 'font-display-brainrot break-words text-xl font-black text-ink'
                            }
                          >
                            {pair.giver}
                          </span>
                        </div>

                        {isRevealed ? (
                          <span className="shrink-0 rounded-full border border-ink bg-lime px-2.5 py-0.5 text-xs font-black text-ink">
                            Vu ✓
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="grid size-8 shrink-0 place-items-center rounded-xl bg-pink text-surface transition-transform group-hover:scale-105"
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

                      <span className="mt-3 text-xs font-extrabold uppercase tracking-eyebrow text-pink">
                        {isRevealed
                          ? 'Revoir mon tirage'
                          : 'Découvrir mon tirage →'}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              {/* Vue Organisateur protégée */}
              <div className="mt-12 flex flex-col items-center border-t-2 border-ink/10 pt-8 text-center">
                <p className="text-xs font-extrabold uppercase tracking-eyebrow text-muted">
                  Mode organisateur
                </p>
                <button
                  type="button"
                  onClick={() => setIsOrganizerOpen(true)}
                  className="mt-3 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-ink bg-surface px-5 py-2.5 text-sm font-bold text-ink shadow-sticker transition-colors hover:bg-ink hover:text-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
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
