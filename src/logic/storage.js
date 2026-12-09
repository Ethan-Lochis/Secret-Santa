const STORAGE_KEY = 'secret-santa-session-v1'
const VALID_SCREENS = new Set(['landing', 'participants', 'draw'])

/**
 * Charge l'état de la session depuis localStorage de manière tolérante aux erreurs.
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

    const participants = Array.isArray(parsed.participants)
      ? parsed.participants.filter(
          (item) => typeof item === 'string' && item.trim().length > 0
        )
      : []

    const participantSet = new Set(participants)

    const pairs = Array.isArray(parsed.pairs)
      ? parsed.pairs.filter(
          (pair) =>
            pair &&
            typeof pair.giver === 'string' &&
            typeof pair.receiver === 'string' &&
            participantSet.has(pair.giver) &&
            participantSet.has(pair.receiver) &&
            pair.giver !== pair.receiver
        )
      : []

    const hasValidDraw =
      pairs.length === participants.length && participants.length >= 3

    const revealedGivers = Array.isArray(parsed.revealedGivers)
      ? parsed.revealedGivers.filter(
          (name) => typeof name === 'string' && participantSet.has(name)
        )
      : []

    let screen = VALID_SCREENS.has(parsed.screen) ? parsed.screen : 'landing'
    if (screen === 'draw' && !hasValidDraw) {
      screen = participants.length > 0 ? 'participants' : 'landing'
    }

    return {
      screen,
      participants,
      pairs: hasValidDraw ? pairs : [],
      revealedGivers: hasValidDraw ? revealedGivers : [],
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

/**
 * Efface la session sauvegardée.
 */
export function clearSession() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore les erreurs de stockage
  }
}
