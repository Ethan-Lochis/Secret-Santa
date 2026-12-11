import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const BULBS = [
  { id: 0, bgClass: 'bg-cranberry', glowClass: 'bulb-glow-cranberry', group: 'even' },
  { id: 1, bgClass: 'bg-gold', glowClass: 'bulb-glow-gold', group: 'odd' },
  { id: 2, bgClass: 'bg-holly', glowClass: 'bulb-glow-holly', group: 'even' },
  { id: 3, bgClass: 'bg-cream', glowClass: 'bulb-glow-cream', group: 'odd' },
  { id: 4, bgClass: 'bg-cranberry', glowClass: 'bulb-glow-cranberry', group: 'even' },
  { id: 5, bgClass: 'bg-gold', glowClass: 'bulb-glow-gold', group: 'odd' },
  { id: 6, bgClass: 'bg-holly', glowClass: 'bulb-glow-holly', group: 'even' },
  { id: 7, bgClass: 'bg-cranberry', glowClass: 'bulb-glow-cranberry', group: 'odd' },
  { id: 8, bgClass: 'bg-gold', glowClass: 'bulb-glow-gold', group: 'even' },
  { id: 9, bgClass: 'bg-cream', glowClass: 'bulb-glow-cream', group: 'odd' },
  { id: 10, bgClass: 'bg-holly', glowClass: 'bulb-glow-holly', group: 'even' },
  { id: 11, bgClass: 'bg-cranberry', glowClass: 'bulb-glow-cranberry', group: 'odd' },
  { id: 12, bgClass: 'bg-gold', glowClass: 'bulb-glow-gold', group: 'even' },
  { id: 13, bgClass: 'bg-holly', glowClass: 'bulb-glow-holly', group: 'odd' },
]

/**
 * Guirlande clignotante de Noël accrochée sous le col Fair Isle.
 * Chaque ampoule est fixée sur un feston de fil continu en SVG.
 */
export default function FairyLights({ enabled = true }) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!enabled || !containerRef.current) return undefined

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const evenBulbs = containerRef.current.querySelectorAll('[data-bulb-group="even"]')
      const oddBulbs = containerRef.current.querySelectorAll('[data-bulb-group="odd"]')

      gsap.to(evenBulbs, {
        opacity: 0.42,
        scale: 0.9,
        duration: 0.75,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.08,
      })

      gsap.fromTo(
        oddBulbs,
        { opacity: 0.42, scale: 0.9 },
        {
          opacity: 1,
          scale: 1.08,
          duration: 0.75,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.08,
        }
      )
    })

    return () => mm.revert()
  }, [enabled])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative z-10 flex w-full items-start overflow-hidden"
    >
      {BULBS.map((bulb, idx) => (
        <div
          key={bulb.id}
          className={`relative h-10 flex-1 ${idx > 7 ? 'hidden sm:block' : 'block'}`}
        >
          {/* Fil festonné continu qui relie chaque douille */}
          <svg
            viewBox="0 0 100 28"
            preserveAspectRatio="none"
            className="h-7 w-full overflow-visible text-pine"
          >
            <path
              d="M 0 2 Q 50 26 100 2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Douille + ampoule fixées au creux du fil */}
          <div className="absolute left-1/2 top-3 flex -translate-x-1/2 flex-col items-center">
            <span className="h-2 w-2.5 rounded-t-xs border border-pine bg-pine" />
            <span
              data-bulb-group={bulb.group}
              className={`h-4 w-3 rounded-b-full rounded-t-sm border-2 border-pine transition-opacity ${
                enabled
                  ? `${bulb.bgClass} ${bulb.glowClass} opacity-100`
                  : 'bg-sand opacity-45'
              }`}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
