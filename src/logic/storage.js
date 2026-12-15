import { isValidDrawPairs } from './draw.js'
import { normalizeParticipantName } from './participants.js'

const STORAGE_KEY = 'secret-santa-session-v1'
const VALID_SCREENS = new Set(['landing', 'participants', 'draw'])

/**
 * Normalise et déduplique (insensible à la casse) une liste brute de participants.
 * @param {unknown} rawParticipants
 * @returns {string[]}
 */
function sanitizeParticipants(rawParticipants) {
  if (!Array.isArray(rawParticipants)) return []

  const seen = new Set()
  const sanitized = []

  for (const item of rawParticipants) {
    if (typeof item !== 'string') continue
    const normalized = normalizeParticipantName(item)
    if (!normalized) continue

    const key = normalized.toLocaleLowerCase('fr-FR')
    if (seen.has(key)) continue

    seen.add(key)
    sanitized.push(normalized)
  }

  return sanitized
}

/**
 * Charge l'état de la session depuis localStorage de manière tolérante aux erreurs,
 * tout en garantissant l'intégrité des invariants métier (unicité et bijection du tirage).
 *
 * @returns {{
 *   screen: 'landing' | 'participants' | 'draw',
 *   participants: string[],
 *   pairs: Array<{ giver: string, receiver: string }>,
 *   revealedGivers: string[]
 * } | null}
 */
export function loadSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null

    const participants = sanitizeParticipants(parsed.participants)
    const participantSet = new Set(participants)

    const candidatePairs = Array.isArray(parsed.pairs) ? parsed.pairs : []
    const hasValidDraw = isValidDrawPairs(participants, candidatePairs)

    const revealedGivers = hasValidDraw && Array.isArray(parsed.revealedGivers)
      ? Array.from(
          new Set(
            parsed.revealedGivers.filter(
              (name) => typeof name === 'string' && participantSet.has(name)
            )
          )
        )
      : []

    let screen = VALID_SCREENS.has(parsed.screen) ? parsed.screen : 'landing'
    if (screen === 'draw' && !hasValidDraw) {
      screen = participants.length > 0 ? 'participants' : 'landing'
    }

    return {
      screen,
      participants,
      pairs: hasValidDraw ? candidatePairs : [],
      revealedGivers,
    }
  } catch {
    return null
  }
}

/**
 * Sauvegarde la session en cours dans localStorage.
 * @param {{
 *   screen: string,
 *   participants: string[],
 *   pairs: Array<{ giver: string, receiver: string }>,
 *   revealedGivers: string[]
 * }} session
 */
export function saveSession(session) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  } catch {
    // Ignore les erreurs de quota ou de navigation privée
  }
}
