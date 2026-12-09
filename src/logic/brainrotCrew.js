import tralaleroImg from '../assets/tralalero.jpg'
import ballerinaImg from '../assets/ballerina.jpg'
import bombardiroImg from '../assets/bombardiro.jpg'

/**
 * Personnages emblématiques de l'édition Secret Brainrot.
 * Centralise les portraits et répliques pour éviter toute duplication.
 */
export const BRAINROT_CREW = [
  {
    id: 'tralalero',
    name: 'Tralalero Tralala',
    role: 'Arbitre anti-triche',
    tagline: 'Garantit que personne ne se tire soi-même, même en baskets bleues.',
    image: tralaleroImg,
  },
  {
    id: 'ballerina',
    name: 'Ballerina Cappuccina',
    role: 'Gardienne des secrets',
    tagline: 'Veille sur les dossiers secrets entre deux pirouettes caféinées.',
    image: ballerinaImg,
  },
  {
    id: 'bombardiro',
    name: 'Bombardiro Crocodilo',
    role: 'Livreur de dingueries',
    tagline: 'Largage de cadeaux certifié sans spoiler sur tout le multivers.',
    image: bombardiroImg,
  },
]

/**
 * Associe de façon déterministe un personnage Brainrot à un index de participant.
 * @param {number} index
 */
export function getCrewMemberForIndex(index) {
  return BRAINROT_CREW[index % BRAINROT_CREW.length]
}
