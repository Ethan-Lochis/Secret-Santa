import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Header from './components/Header'
import Landing from './components/Landing'
import Participants from './components/Participants'
import DrawReveal from './components/DrawReveal'
import { generateSecretSantaDraw } from './logic/draw'
import { loadSession, saveSession } from './logic/storage'

export default function App() {
  const [initialSession] = useState(() => loadSession())
  const [screen, setScreen] = useState(initialSession?.screen ?? 'landing')
  const [participants, setParticipants] = useState(
    initialSession?.participants ?? []
  )
  const [pairs, setPairs] = useState(initialSession?.pairs ?? [])
  const [revealedGivers, setRevealedGivers] = useState(
    initialSession?.revealedGivers ?? []
  )

  useEffect(() => {
    saveSession({
      screen,
      participants,
      pairs,
      revealedGivers,
    })
  }, [screen, participants, pairs, revealedGivers])

  function handleAddParticipant(name) {
    setParticipants((prev) => [...prev, name])
    setPairs([])
    setRevealedGivers([])
  }

  function handleRemoveParticipant(nameToRemove) {
    setParticipants((prev) => prev.filter((name) => name !== nameToRemove))
    setPairs([])
    setRevealedGivers([])
  }

  function handleLaunchDraw() {
    const newPairs = generateSecretSantaDraw(participants)
    setPairs(newPairs)
    setRevealedGivers([])
    setScreen('draw')
  }

  function handleRedraw() {
    const newPairs = generateSecretSantaDraw(participants)
    setPairs(newPairs)
    setRevealedGivers([])
  }

  function handleMarkRevealed(giver) {
    setRevealedGivers((prev) =>
      prev.includes(giver) ? prev : [...prev, giver]
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-speakeasy-table relative flex min-h-svh flex-col text-ivory">
        {/* Micro-texture feutre de table de jeu */}
        <div
          aria-hidden="true"
          className="bg-felt-grain pointer-events-none fixed inset-0 z-0 opacity-65"
        />

        <Header
          currentScreen={screen}
          onLogoClick={() => setScreen('landing')}
          showZeroSpoiler={screen !== 'landing'}
        />

        <main className="relative z-10 flex flex-1 flex-col">
          <AnimatePresence mode="wait">
            {screen === 'landing' && (
              <motion.div
                key="landing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="flex flex-1 flex-col"
              >
                <Landing onStart={() => setScreen('participants')} />
              </motion.div>
            )}

            {screen === 'participants' && (
              <motion.div
                key="participants"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col"
              >
                <Participants
                  participants={participants}
                  onAddParticipant={handleAddParticipant}
                  onRemoveParticipant={handleRemoveParticipant}
                  onBack={() => setScreen('landing')}
                  onLaunchDraw={handleLaunchDraw}
                />
              </motion.div>
            )}

            {screen === 'draw' && (
              <motion.div
                key="draw"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col"
              >
                <DrawReveal
                  pairs={pairs}
                  revealedGivers={revealedGivers}
                  onMarkRevealed={handleMarkRevealed}
                  onRedraw={handleRedraw}
                  onBackToParticipants={() => setScreen('participants')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  )
}
