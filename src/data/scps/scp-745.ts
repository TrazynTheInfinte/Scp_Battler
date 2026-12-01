import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-745',
  name: 'SCP-745',
  objectClass: 'Euclid',
  wave: 23,
  types: ['Reality', 'Antimemetic'],
  stats: { template: 'fastPhysical' },
  moves: ['high-beams', 'ambush', 'blink', 'crimson-residue'],
  moveNames: { ambush: 'Out of the Dark', blink: 'Lights Off', 'crimson-residue': 'Claw' },
  signatureMove: phys('high-beams', 'High Beams', 'Reality', 80, 100, [foe({ acc: -1 }, 30)]),
  ability: 'deerInHeadlights',
  eligibility: "A nocturnal predator whose glowing head blinds prey so nobody sees the body behind the light.",
  dossier: {
    nickname: "The Headlights",
    authors: "Sorts",
    images: [],
  },
} satisfies ScpDefinition
