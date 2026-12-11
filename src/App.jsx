import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Header from './components/Header'
import FairyLights from './components/FairyLights'
import Landing from './components/Landing'
import Participants from './components/Participants'
import DrawReveal from './components/DrawReveal'
import { generateSecretSantaDraw } from './logic/draw'
import { loadSession, saveSession } from './logic/storage'

const SNOWFLAKES = Array.from({ length: 18 }, (_, i) => i)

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
  const [lightsOn, setLightsOn] = useState(true)

  useEffect(() => {
    saveSession({
      screen,
      participants,
      pairs,
      revealedGivers,
    })
  }, [screen, participants, pairs, revealedGivers])

  const snowMaskStyle = {
    '--snow-svg': `url("${import.meta.env.BASE_URL}snow-svgrepo-com.svg")`,
  }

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
      <div className="bg-knit-texture relative flex min-h-svh flex-col overflow-x-clip text-pine">
        {/* Col de pull moche tricoté Fair Isle + bordure côtelée + guirlande */}
        <div
          aria-hidden="true"
          className="bg-knit-band relative z-20 h-3.5 w-full shrink-0 border-b-2 border-pine"
        />
        <div
          aria-hidden="true"
          className="bg-knit-collar relative z-20 h-1.5 w-full shrink-0 border-b-2 border-pine"
        />
        <FairyLights enabled={lightsOn} />

        <div className="snow-bg" style={snowMaskStyle} aria-hidden="true">
          {SNOWFLAKES.map((id) => (
            <span key={id} className="snowflake" />
          ))}
        </div>
        <Header
          onLogoClick={() => setScreen('landing')}
          showZeroSpoiler={screen !== 'landing'}
          lightsOn={lightsOn}
          onToggleLights={() => setLightsOn((prev) => !prev)}
        />

        <main className="relative z-10 flex flex-1 flex-col">
          <AnimatePresence mode="wait">
            {screen === 'landing' && (
              <motion.div
                key="landing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="flex flex-1 flex-col"
              >
                <Landing onStart={() => setScreen('participants')} />
              </motion.div>
            )}

            {screen === 'participants' && (
              <motion.div
                key="participants"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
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
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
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

        {/* Bande tricotée Fair Isle en bas de l'écran */}
        <div
          aria-hidden="true"
          className="bg-knit-band relative z-20 h-2.5 w-full shrink-0 border-t-2 border-pine"
        />
      </div>
    </MotionConfig>
  )
}
