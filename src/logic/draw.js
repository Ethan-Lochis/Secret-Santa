import { MIN_PARTICIPANTS } from './participants.js'

const MAX_SHUFFLE_ATTEMPTS = 64

/**
 * Mélange une copie du tableau via l'algorithme de Fisher-Yates (uniforme).
 * @template T
 * @param {T[]} items
 * @returns {T[]}
 */
function fisherYatesShuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Génère une permutation circulaire (algorithme de Sattolo) garantissant
 * qu'aucun élément ne reste à sa position d'origine (dérangement strict).
 * @template T
 * @param {T[]} items
 * @returns {T[]}
 */
function sattoloDerangement(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    // Indice strictement inférieur à i pour garantir l'absence de point fixe
    const j = Math.floor(Math.random() * i)
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Vérifie qu'une permutation est un dérangement strict (aucun participant
 * ne s'offre un cadeau à lui-même).
 * @param {string[]} givers
 * @param {string[]} receivers
 * @returns {boolean}
 */
function isStrictDerangement(givers, receivers) {
  return givers.every((giver, index) => giver !== receivers[index])
}

/**
 * Vérifie qu'un ensemble de paires forme un tirage Secret Santa valide :
 * - au moins MIN_PARTICIPANTS participants,
 * - bijection exacte (chaque participant donne 1 fois et reçoit 1 fois),
 * - dérangement strict (giver !== receiver).
 *
 * @param {string[]} participants
 * @param {Array<{ giver: string, receiver: string }>} pairs
 * @returns {boolean}
 */
export function isValidDrawPairs(participants, pairs) {
  if (
    !Array.isArray(participants) ||
    !Array.isArray(pairs) ||
    participants.length < MIN_PARTICIPANTS ||
    pairs.length !== participants.length
  ) {
    return false
  }

  const participantSet = new Set(participants)
  if (participantSet.size !== participants.length) {
    return false
  }

  const givers = new Set()
  const receivers = new Set()

  for (const pair of pairs) {
    if (
      !pair ||
      typeof pair.giver !== 'string' ||
      typeof pair.receiver !== 'string' ||
      pair.giver === pair.receiver ||
      !participantSet.has(pair.giver) ||
      !participantSet.has(pair.receiver)
    ) {
      return false
    }
    givers.add(pair.giver)
    receivers.add(pair.receiver)
  }

  return (
    givers.size === participants.length &&
    receivers.size === participants.length
  )
}

/**
 * Génère un tirage Secret Santa valide pour une liste de participants uniques.
 *
 * Algorithme :
 * 1. Tente jusqu'à 64 mélanges Fisher-Yates afin d'obtenir une distribution
 *    uniforme sur l'ensemble des dérangements possibles (sans point fixe).
 * 2. En cas de repli statistique, applique l'algorithme de Sattolo qui garantit
 *    mathématiquement un dérangement strict en temps O(n).
 *
 * @param {string[]} participants - Liste de prénoms uniques (>= MIN_PARTICIPANTS).
 * @returns {Array<{ giver: string, receiver: string }>}
 */
export function generateSecretSantaDraw(participants) {
  if (!Array.isArray(participants) || participants.length < MIN_PARTICIPANTS) {
    throw new Error(
      `Au moins ${MIN_PARTICIPANTS} participants sont requis pour lancer le tirage.`
    )
  }

  const uniqueKeys = new Set(
    participants.map((name) => String(name).toLocaleLowerCase('fr-FR'))
  )
  if (uniqueKeys.size !== participants.length) {
    throw new Error(
      'Les participants doivent tous avoir un prénom unique pour lancer le tirage.'
    )
  }

  let receivers = null

  for (let attempt = 0; attempt < MAX_SHUFFLE_ATTEMPTS; attempt += 1) {
    const candidate = fisherYatesShuffle(participants)
    if (isStrictDerangement(participants, candidate)) {
      receivers = candidate
      break
    }
  }

  if (!receivers) {
    receivers = sattoloDerangement(participants)
  }

  return participants.map((giver, index) => ({
    giver,
    receiver: receivers[index],
  }))
}
