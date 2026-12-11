import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import CardReveal from './CardReveal'
import OrganizerModal from './OrganizerModal'

const CARD_SUITS = ['♠', '♦', '♣', '♥']

/**
 * Écran 3 — Tirage & Révélation Anti-Spoiler (Pass & Play — Casino Clandestin).
 * Chaque joueur clique sur sa carte posée face cachée, confirme son identité sous la table,
 * puis retourne sa carte 3D avant de la refermer pour le joueur suivant.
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
        {/* Barre supérieure (masquée pendant une révélation active) */}
        {!activePair && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            <button
              type="button"
              onClick={onBackToParticipants}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-1 py-2 text-sm font-semibold text-ivory-muted transition-colors hover:text-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-4.5 shrink-0"
              >
                <path d="M16 10H4M9 5l-5 5 5 5" />
              </svg>
              <span>Modifier la table</span>
            </button>

            <button
              type="button"
              onClick={onRedraw}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-brass-line-strong bg-baize/85 px-4 py-2 text-xs font-bold uppercase tracking-eyebrow text-champagne transition-colors hover:border-champagne hover:bg-baize-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
            >
              <span>Rebattre les cartes</span>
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
              className="py-2 sm:py-4"
            >
              <CardReveal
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
              {/* En-tête + compteur de révélations */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
                    Étape 2 sur 2 · Sous la table
                  </p>
                  <h1
                    id="draw-reveal-title"
                    className="font-serif-display mt-2 text-4xl font-black leading-none tracking-hero text-ivory sm:text-5xl md:text-6xl"
                  >
                    {allRevealed ? (
                      <>
                        Les cartes sont{' '}
                        <span className="italic text-champagne">tirées !</span>
                      </>
                    ) : (
                      <>
                        À qui la{' '}
                        <span className="italic text-champagne">main ?</span>
                      </>
                    )}
                  </h1>
                  <p className="mt-3 max-w-xl text-base text-ivory-muted">
                    {allRevealed
                      ? 'Chaque convive connaît désormais sa cible secrète. Que le réveillon commence !'
                      : 'Passez l’appareil sous la table : chacun touche son prénom pour retourner sa carte en toute discrétion.'}
                  </p>
                </div>

                <div className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-brass-line-strong bg-baize/90 px-4 py-2 text-sm font-bold text-ivory sm:self-end">
                  <span
                    aria-hidden="true"
                    className="shadow-neon-dot size-2.5 rounded-full bg-neon-ruby"
                  />
                  <span className="tabular-nums">
                    {revealedCount} / {totalCount} cartes tirées
                  </span>
                </div>
              </div>

              {/* Bannière de fin */}
              {allRevealed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-velvet-gradient shadow-speakeasy mt-6 rounded-card border border-champagne/55 p-5 text-ivory"
                >
                  <p className="font-serif-display text-xl font-bold text-champagne">
                    Donne complète, le secret est scellé !
                  </p>
                  <p className="mt-1 text-sm text-ivory-muted">
                    En cas d&apos;oubli, chacun peut encore consulter sa carte
                    ci-dessous ou le croupier peut ouvrir le récapitulatif
                    protégé.
                  </p>
                </motion.div>
              )}

              {/* Grille des cartes de joueurs */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {pairs.map((pair, index) => {
                  const isRevealed = revealedSet.has(pair.giver)
                  const suit = CARD_SUITS[index % CARD_SUITS.length]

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
                          ? 'group flex min-h-28 cursor-pointer flex-col justify-between rounded-card border border-brass-line bg-night/60 p-5 text-left transition-colors hover:border-brass-line-strong hover:bg-baize/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night'
                          : 'bg-baize-card shadow-speakeasy group flex min-h-28 cursor-pointer flex-col justify-between rounded-card border border-brass-line-strong p-5 text-left transition-colors hover:border-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night'
                      }
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={
                            isRevealed
                              ? 'font-serif-display break-words text-2xl font-bold text-ivory-muted group-hover:text-ivory'
                              : 'font-serif-display break-words text-2xl font-bold text-ivory'
                          }
                        >
                          {pair.giver}
                        </span>

                        {isRevealed ? (
                          <span className="shrink-0 rounded-full border border-brass-line bg-baize px-2.5 py-0.5 text-xs font-bold text-champagne/80">
                            Vu ✓
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="bg-velvet-gradient grid size-9 shrink-0 place-items-center rounded-xl border border-champagne/45 font-serif-display text-base text-champagne transition-transform group-hover:scale-105"
                          >
                            {suit}
                          </span>
                        )}
                      </div>

                      <span
                        className={`mt-4 text-xs font-bold uppercase tracking-eyebrow ${
                          isRevealed ? 'text-ivory-dim' : 'text-champagne'
                        }`}
                      >
                        {isRevealed
                          ? 'Revoir ma carte'
                          : 'Tirer ma carte →'}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              {/* Vue Organisateur protégée */}
              <div className="mt-12 flex flex-col items-center border-t border-brass-line pt-8 text-center">
                <p className="text-xs font-bold uppercase tracking-eyebrow-wide text-ivory-dim">
                  Mode organisateur · Livre du croupier
                </p>
                <button
                  type="button"
                  onClick={() => setIsOrganizerOpen(true)}
                  className="mt-3 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-brass-line-strong bg-baize/85 px-5 py-2.5 text-sm font-bold text-champagne transition-colors hover:border-champagne hover:bg-baize-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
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
