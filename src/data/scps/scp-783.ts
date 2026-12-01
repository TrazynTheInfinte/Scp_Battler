import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-783',
  name: 'SCP-783',
  objectClass: 'Keter',
  wave: 23,
  types: ['Reality', 'Thaumic'],
  stats: { template: 'mixedAttacker' },
  moves: ['crooked-mile', 'ambush', 'decay', 'blink'],
  moveNames: { ambush: 'Knock at Night', decay: 'Crumble', blink: 'Through the Crack' },
  signatureMove: phys('crooked-mile', 'Crooked Mile', 'Reality', 85, 100, [foe({ def: -1 }, 30)]),
  ability: 'crookedHouse',
  eligibility: "A hostile entity that bends the houses of people alone at night until it can come inside.",
  dossier: {
    nickname: "There Was A Crooked Man",
    authors: "S D Locke",
    images: [],
  },
} satisfies ScpDefinition
