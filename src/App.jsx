import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Header from './components/Header'
import Landing from './components/Landing'

const SNOWFLAKES = Array.from({ length: 18 }, (_, i) => i)

export default function App() {
  const [screen, setScreen] = useState('landing')
  const snowMaskStyle = {
    '--snow-svg': `url("${import.meta.env.BASE_URL}snow-svgrepo-com.svg")`,
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-svh flex-col bg-cream text-pine">
      <div className="snow-bg" style={snowMaskStyle} aria-hidden="true">
        {SNOWFLAKES.map((id) => (
          <span key={id} className="snowflake" />
        ))}
      </div>
      <Header onLogoClick={() => setScreen('landing')} />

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
            <motion.section
              key="participants"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-12 text-center"
            >
              <div className="w-full rounded-card border-2 border-pine bg-surface p-8 shadow-card-sand">
                <p className="text-xs font-bold uppercase tracking-eyebrow text-cranberry">
                  Étape suivante
                </p>
                <h2 className="font-display-wonk mt-2 text-3xl font-bold text-pine sm:text-4xl">
                  Saisie des participants
                </h2>
                <p className="mt-3 text-base text-pine/70">
                  L&apos;écran d&apos;accueil est prêt ! Partage le prochain écran
                  Figma ou dis-moi quand tu veux qu&apos;on passe à la saisie des
                  participants.
                </p>
                <button
                  type="button"
                  onClick={() => setScreen('landing')}
                  className="mt-6 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xl border-2 border-pine px-6 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-surface"
                >
                  Retour à l&apos;accueil
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
      </div>
    </MotionConfig>
  )
}
