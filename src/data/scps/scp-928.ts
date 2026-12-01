import { spec } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-928',
  name: 'SCP-928',
  objectClass: 'Euclid',
  wave: 26,
  types: ['Thaumic', 'Temporal'],
  stats: { template: 'mixedAttacker' },
  moves: ['checkmate', 'smite', 'turn-back-time', 'ambush'],
  moveNames: { smite: 'Royal Decree', 'turn-back-time': 'Replay the Game', ambush: "Knight's Move" },
  signatureMove: spec('checkmate', 'Checkmate', 'Thaumic', 90, 90),
  ability: 'openingGambit',
  eligibility: "A ceramic chess king that is playing a long, deadly game with the people around it.",
  dossier: {
    nickname: "The White King",
    authors: "Dave Rapp, Akumeoy",
    images: [],
  },
} satisfies ScpDefinition
