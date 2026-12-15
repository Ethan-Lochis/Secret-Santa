import { generateSecretSantaDraw, isValidDrawPairs } from './draw.js'
import { MIN_PARTICIPANTS, validateParticipantName } from './participants.js'
import { loadSession } from './storage.js'

const EMPTY_SESSION = {
  screen: 'landing',
  participants: [],
  pairs: [],
  revealedGivers: [],
}

/**
 * Initialise l'état de la session depuis localStorage ou retourne une session vierge.
 * @returns {typeof EMPTY_SESSION}
 */
export function initSession() {
  return loadSession() ?? EMPTY_SESSION
}

/**
 * Reducer pur gérant toutes les transitions de session de manière atomique,
 * en faisant respecter les invariants métier directement à la frontière.
 *
 * @param {typeof EMPTY_SESSION} state
 * @param {
 *   | { type: 'NAVIGATE', screen: 'landing' | 'participants' | 'draw' }
 *   | { type: 'ADD_PARTICIPANT', name: string }
 *   | { type: 'REMOVE_PARTICIPANT', name: string }
 *   | { type: 'LAUNCH_DRAW' }
 *   | { type: 'REDRAW' }
 *   | { type: 'MARK_REVEALED', giver: string }
 * } action
 * @returns {typeof EMPTY_SESSION}
 */
export function sessionReducer(state, action) {
  switch (action.type) {
    case 'NAVIGATE': {
      if (
        action.screen === 'draw' &&
        !isValidDrawPairs(state.participants, state.pairs)
      ) {
        return state
      }
      return { ...state, screen: action.screen }
    }

    case 'ADD_PARTICIPANT': {
      const validation = validateParticipantName(action.name, state.participants)
      if (!validation.valid) {
        return state
      }
      return {
        ...state,
        participants: [...state.participants, validation.normalized],
        pairs: [],
        revealedGivers: [],
      }
    }

    case 'REMOVE_PARTICIPANT':
      return {
        ...state,
        participants: state.participants.filter((name) => name !== action.name),
        pairs: [],
        revealedGivers: [],
      }

    case 'LAUNCH_DRAW':
      if (state.participants.length < MIN_PARTICIPANTS) {
        return state
      }
      return {
        ...state,
        pairs: generateSecretSantaDraw(state.participants),
        revealedGivers: [],
        screen: 'draw',
      }

    case 'REDRAW':
      if (state.participants.length < MIN_PARTICIPANTS) {
        return state
      }
      return {
        ...state,
        pairs: generateSecretSantaDraw(state.participants),
        revealedGivers: [],
      }

    case 'MARK_REVEALED': {
      const isKnownGiver = state.pairs.some(
        (pair) => pair.giver === action.giver
      )
      if (!isKnownGiver || state.revealedGivers.includes(action.giver)) {
        return state
      }
      return {
        ...state,
        revealedGivers: [...state.revealedGivers, action.giver],
      }
    }

    default:
      return state
  }
}
