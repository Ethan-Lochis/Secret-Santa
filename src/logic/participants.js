/**
 * Nombre minimum de participants requis pour lancer un tirage Secret Santa valide.
 */
export const MIN_PARTICIPANTS = 3

/**
 * Normalise un prénom saisi en supprimant les espaces superflus en début, fin et milieu.
 * @param {string} rawName
 * @returns {string}
 */
export function normalizeParticipantName(rawName) {
  return String(rawName ?? '')
    .trim()
    .replace(/\s+/g, ' ')
}

/**
 * Valide l'ajout d'un participant selon les règles métier :
 * - Interdit les champs vides ou composés uniquement d'espaces.
 * - Interdit les doublons de manière insensible à la casse (ex. "Lucas" == "lucas").
 *
 * @param {string} rawName - Prénom saisi dans le champ.
 * @param {string[]} existingParticipants - Liste actuelle des participants.
 * @returns {{ valid: boolean, normalized: string, error: string | null }}
 */
export function validateParticipantName(rawName, existingParticipants) {
  const normalized = normalizeParticipantName(rawName)

  if (!normalized) {
    return {
      valid: false,
      normalized,
      error:
        'Oups ! Un fantôme de Noël ne peut pas offrir de cadeau. Saisissez un prénom !',
    }
  }

  const normalizedKey = normalized.toLocaleLowerCase('fr-FR')
  const isDuplicate = existingParticipants.some(
    (participant) => participant.toLocaleLowerCase('fr-FR') === normalizedKey
  )

  if (isDuplicate) {
    return {
      valid: false,
      normalized,
      error: `« ${normalized} » a déjà son pull sur la liste ! Pas de double ration de cadeaux.`,
    }
  }

  return {
    valid: true,
    normalized,
    error: null,
  }
}

/**
 * Calcule le nombre de participants manquants avant d'atteindre le minimum requis.
 * @param {number} count
 * @returns {number}
 */
export function getRemainingMinimumCount(count) {
  return Math.max(0, MIN_PARTICIPANTS - count)
}
