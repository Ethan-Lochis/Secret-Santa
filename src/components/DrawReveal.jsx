import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import CardReveal from './CardReveal'
import OrganizerModal from './OrganizerModal'

const CARD_SUITS = ['♠', '♦', '♣', '♥']

/**
 * Écran 3 — Tirage & Révélation Anti-Spoiler (Pass & Play — Salon Privé).
 * Barre de progression laiton, cartes face cachée par participant
 * et vue organisateur protégée par modale de confirmation.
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
  const progress = totalCount > 0 ? revealedCount / totalCount : 0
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

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={onRedraw}
              className="bg-obsidian-surface font-engraved inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-brass-line-strong px-4 py-2 text-xs font-bold uppercase tracking-eyebrow text-champagne transition-colors hover:border-champagne hover:bg-baize-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
            >
              <span>Rebattre les cartes</span>
            </motion.button>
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
                  <p className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-champagne">
                    Étape II · Sous la table
                  </p>
                  <h1
                    id="draw-reveal-title"
                    className="font-serif-display mt-2 text-4xl font-black leading-none tracking-hero text-ivory sm:text-5xl md:text-6xl"
                  >
                    {allRevealed ? (
                      <>
                        Les cartes sont{' '}
                        <span className="italic text-champagne">tirées</span>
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
                      ? 'Chaque convive connaît désormais sa cible secrète. Que le réveillon commence.'
                      : 'Passez l’appareil sous la table : chacun touche son prénom pour retourner sa carte en privé.'}
                  </p>
                </div>

                <div className="bg-obsidian-surface inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-brass-line-strong px-4 py-2 sm:self-end">
                  <span className="font-engraved tabular-nums text-xs font-bold uppercase tracking-eyebrow text-ivory">
                    {revealedCount} / {totalCount} tirées
                  </span>
                </div>
              </div>

              {/* Barre de progression laiton */}
              <div
                aria-hidden="true"
                className="mt-6 h-1.5 w-full overflow-hidden rounded-full border border-brass-line bg-night/85"
              >
                <motion.div
                  initial={false}
                  animate={{ scaleX: progress }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-brass-gradient h-full w-full origin-left rounded-full"
                />
              </div>

              {/* Bannière de fin */}
              {allRevealed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="bg-velvet-gradient shadow-speakeasy mt-6 rounded-card-lg border border-champagne/55 p-3"
                >
                  <div className="rounded-card border border-champagne/30 bg-velvet-deep/35 p-5 text-ivory">
                    <p className="font-serif-display text-xl font-bold text-champagne-bright">
                      Donne complète, le secret est scellé
                    </p>
                    <p className="mt-1.5 text-sm text-ivory-muted">
                      En cas d&apos;oubli, chacun peut encore consulter sa carte
                      ci-dessous ou l&apos;organisateur peut ouvrir le
                      récapitulatif protégé.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Grille des cartes de joueurs */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {pairs.map((pair, index) => {
                  const isRevealed = revealedSet.has(pair.giver)
                  const suit = CARD_SUITS[index % CARD_SUITS.length]
                  const isRedSuit = suit === '♦' || suit === '♥'

                  return (
                    <motion.button
                      key={pair.giver}
                      type="button"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: Math.min(index * 0.04, 0.35),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -3 }}
                      whileTap={{ y: 1 }}
                      onClick={() => setSelectedGiver(pair.giver)}
                      className={
                        isRevealed
                          ? 'group relative flex min-h-32 cursor-pointer flex-col justify-between overflow-hidden rounded-card border border-brass-line bg-obsidian/70 p-5 text-left transition-colors hover:border-brass-line-strong hover:bg-baize/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night'
                          : 'bg-baize-card shadow-speakeasy group relative flex min-h-32 cursor-pointer flex-col justify-between overflow-hidden rounded-card border border-champagne/45 p-5 text-left transition-all hover:border-champagne-bright hover:shadow-speakeasy-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night'
                      }
                    >
                      {/* Motif losanges discret sur les cartes non encore tirées */}
                      {!isRevealed && (
                        <div
                          aria-hidden="true"
                          className="bg-artdeco-grid pointer-events-none absolute inset-0 opacity-30 transition-opacity group-hover:opacity-45"
                        />
                      )}

                      <div className="relative z-10 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-engraved block text-xs font-semibold uppercase tracking-eyebrow text-ivory-dim">
                            Siège {String(index + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={
                              isRevealed
                                ? 'font-serif-display mt-1 block break-words text-2xl font-bold text-ivory-muted group-hover:text-ivory'
                                : 'font-serif-display mt-1 block break-words text-2xl font-bold text-ivory'
                            }
                          >
                            {pair.giver}
                          </span>
                        </div>

                        {isRevealed ? (
                          <span className="font-engraved shrink-0 rounded-full border border-brass-line bg-baize px-2.5 py-1 text-xs font-bold uppercase tracking-eyebrow text-champagne/80">
                            Scellé
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className={`bg-velvet-gradient chip-ring grid size-9 shrink-0 place-items-center rounded-full border border-champagne/55 font-serif-display text-base transition-transform duration-300 group-hover:scale-105 ${
                              isRedSuit
                                ? 'text-crimson-alert'
                                : 'text-champagne-bright'
                            }`}
                          >
                            {suit}
                          </span>
                        )}
                      </div>

                      <div className="relative z-10 mt-5 flex items-center justify-between border-t border-brass-line pt-3">
                        <span
                          className={`font-engraved text-xs font-bold uppercase tracking-eyebrow ${
                            isRevealed ? 'text-ivory-dim' : 'text-champagne'
                          }`}
                        >
                          {isRevealed ? 'Revoir ma carte' : 'Tirer ma carte'}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`text-sm transition-transform duration-200 group-hover:translate-x-1 ${
                            isRevealed ? 'text-ivory-dim' : 'text-champagne'
                          }`}
                        >
                          →
                        </span>
                      </div>
                    </motion.button>
                  )
                })}
              </div>

              {/* Vue Organisateur protégée */}
              <div className="mt-14 flex flex-col items-center pt-6 text-center">
                <div
                  aria-hidden="true"
                  className="bg-brass-divider mb-8 h-px w-full opacity-50"
                />
                <p className="font-engraved text-xs font-bold uppercase tracking-eyebrow-wide text-ivory-dim">
                  Livre du croupier
                </p>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsOrganizerOpen(true)}
                  className="bg-obsidian-surface mt-3 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-brass-line-strong px-6 py-2.5 text-sm font-bold text-champagne transition-colors hover:border-champagne hover:bg-baize-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  >
                    <path d="M2.5 10s3-5.5 7.5-5.5S17.5 10 17.5 10s-3 5.5-7.5 5.5S2.5 10 2.5 10z" />
                    <circle cx="10" cy="10" r="2.2" />
                  </svg>
                  <span>Voir le récapitulatif complet</span>
                </motion.button>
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
