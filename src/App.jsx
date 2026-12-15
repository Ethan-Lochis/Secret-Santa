import { useEffect, useReducer, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Header from './components/Header'
import FairyLights from './components/FairyLights'
import Snowfall from './components/Snowfall'
import Landing from './components/Landing'
import Participants from './components/Participants'
import DrawReveal from './components/DrawReveal'
import { initSession, sessionReducer } from './logic/session'
import { saveSession } from './logic/storage'
import { SCREEN_TRANSITION } from './motion/presets'

export default function App() {
  const [session, dispatch] = useReducer(sessionReducer, undefined, initSession)
  const [lightsOn, setLightsOn] = useState(true)

  useEffect(() => {
    saveSession(session)
  }, [session])

  const { screen, participants, pairs, revealedGivers } = session

  function renderScreen() {
    switch (screen) {
      case 'participants':
        return (
          <Participants
            participants={participants}
            onAddParticipant={(name) =>
              dispatch({ type: 'ADD_PARTICIPANT', name })
            }
            onRemoveParticipant={(name) =>
              dispatch({ type: 'REMOVE_PARTICIPANT', name })
            }
            onBack={() => dispatch({ type: 'NAVIGATE', screen: 'landing' })}
            onLaunchDraw={() => dispatch({ type: 'LAUNCH_DRAW' })}
          />
        )

      case 'draw':
        return (
          <DrawReveal
            pairs={pairs}
            revealedGivers={revealedGivers}
            onMarkRevealed={(giver) =>
              dispatch({ type: 'MARK_REVEALED', giver })
            }
            onRedraw={() => dispatch({ type: 'REDRAW' })}
            onBackToParticipants={() =>
              dispatch({ type: 'NAVIGATE', screen: 'participants' })
            }
          />
        )

      case 'landing':
      default:
        return (
          <Landing
            onStart={() =>
              dispatch({ type: 'NAVIGATE', screen: 'participants' })
            }
          />
        )
    }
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
        <Snowfall />

        <Header
          onLogoClick={() => dispatch({ type: 'NAVIGATE', screen: 'landing' })}
          showZeroSpoiler={screen !== 'landing'}
          lightsOn={lightsOn}
          onToggleLights={() => setLightsOn((prev) => !prev)}
        />

        <main className="relative z-10 flex flex-1 flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: screen === 'landing' ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={SCREEN_TRANSITION}
              className="flex flex-1 flex-col"
            >
              {renderScreen()}
            </motion.div>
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
