import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import EnvelopeReveal from './EnvelopeReveal'
import OrganizerModal from './OrganizerModal'

/**
 * Écran 3 — Tirage & Révélation Anti-Spoiler (Pass & Play Pit-Stop #95).
 * Chaque pilote clique sur son prénom, valide son identité en prenant le téléphone,
 * puis découvre sa cible dans un pass Pit-Stop animé avant de masquer le résultat.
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
      className="relative flex flex-1 flex-col overflow-clip"
      aria-labelledby={activePair ? 'reveal-step-title' : 'draw-reveal-title'}
    >
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-10 pt-2 sm:px-8 sm:pt-4 md:px-12">
        {/* Barre supérieure : Retour aux pilotes */}
        {!activePair && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            <button
              type="button"
              onClick={onBackToParticipants}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 py-2 text-sm font-bold text-asphalt/70 transition-colors hover:text-asphalt focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-4.5 shrink-0"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              <span>Modifier les pilotes</span>
            </button>

            <button
              type="button"
              onClick={onRedraw}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-asphalt bg-surface px-4 py-2 text-xs font-bold uppercase tracking-eyebrow text-asphalt transition-colors hover:bg-asphalt hover:text-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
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
                  <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-mcqueen">
                    Étape 2 sur 2 &middot; Passage au stand !
                  </p>
                  <h1
                    id="draw-reveal-title"
                    className="font-display-racing mt-2 text-4xl leading-none tracking-hero text-asphalt sm:text-5xl md:text-6xl"
                  >
                    {allRevealed
                      ? 'Tous les pilotes sont briefés !'
                      : 'À qui le tour ?'}
                  </h1>
                  <p className="mt-3 max-w-xl text-base text-asphalt/80">
                    {allRevealed
                      ? 'Chacun connaît sa cible secrète. En route vers la Piston Cup des cadeaux !'
                      : 'Faites tourner le téléphone dans le paddock : chaque pilote clique sur son nom pour ouvrir son pass secret.'}
                  </p>
                </div>

                <div className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border-2 border-asphalt bg-surface px-4 py-2 text-sm font-bold text-asphalt shadow-card-soft sm:self-end">
                  <span className="size-2.5 rounded-full bg-mcqueen" />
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
                  className="mt-6 rounded-card border-2 border-asphalt bg-bolt-tint p-5 text-asphalt shadow-card-sand"
                >
                  <p className="font-display-racing text-xl">
                    Ka-Chow ! Mission accomplie !
                  </p>
                  <p className="mt-1 text-sm text-asphalt/85">
                    Un trou de mémoire avant le départ ? Chacun peut toujours
                    recliquer sur son nom ci-dessous ou consulter la vue
                    Directeur de course protégée.
                  </p>
                </motion.div>
              )}

              {/* Grille des pilotes */}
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
                          ? 'group flex min-h-24 cursor-pointer flex-col justify-between rounded-card border-2 border-asphalt/30 bg-cream-deep p-5 text-left transition-colors hover:border-asphalt hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
                          : 'group flex min-h-24 cursor-pointer flex-col justify-between rounded-card border-2 border-asphalt bg-surface p-5 text-left shadow-card-sand transition-colors hover:border-mcqueen focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
                      }
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={
                            isRevealed
                              ? 'font-display-racing break-words text-2xl text-asphalt/70 group-hover:text-asphalt'
                              : 'font-display-racing break-words text-2xl text-asphalt'
                          }
                        >
                          {pair.giver}
                        </span>

                        {isRevealed ? (
                          <span className="shrink-0 rounded-full border border-asphalt/25 bg-surface px-2.5 py-0.5 text-xs font-bold text-pit-green">
                            Briefé ✓
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="grid size-8 shrink-0 place-items-center rounded-xl bg-mcqueen text-bolt transition-transform group-hover:scale-105"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="size-4"
                            >
                              <path d="M13.5 2L4.5 13.5h6.5L9.5 22l10-12h-6.5L13.5 2z" />
                            </svg>
                          </span>
                        )}
                      </div>

                      <span className="mt-3 text-xs font-bold uppercase tracking-eyebrow text-mcqueen">
                        {isRevealed
                          ? 'Revoir ma cible au stand'
                          : 'Entrer au stand →'}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              {/* Vue Organisateur protégée */}
              <div className="mt-12 flex flex-col items-center border-t-2 border-asphalt/10 pt-8 text-center">
                <p className="text-xs font-bold uppercase tracking-eyebrow text-asphalt/75">
                  Directeur de course
                </p>
                <button
                  type="button"
                  onClick={() => setIsOrganizerOpen(true)}
                  className="mt-3 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-asphalt bg-surface px-5 py-2.5 text-sm font-bold text-asphalt shadow-card-soft transition-colors hover:bg-asphalt hover:text-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-mcqueen focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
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
