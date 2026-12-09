import { motion } from 'motion/react'

export default function App() {
  return (
    <main className="min-h-svh flex items-center justify-center p-6 bg-snow text-ink">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg border border-black/5 text-center"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-cranberry">
          Pass &amp; Play
        </p>
        <h1 className="mt-2 text-3xl font-bold text-pine">Secret Santa</h1>
        <p className="mt-3 text-sm text-muted">
          Projet initialisé avec React, Vite, Tailwind CSS et Motion.
        </p>
      </motion.div>
    </main>
  )
}
