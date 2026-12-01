import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-684',
  name: 'SCP-684',
  objectClass: 'Euclid',
  wave: 21,
  types: ['Biological', 'Reality'],
  stats: { template: 'wall' },
  moves: ['swallowing-skin', 'leech', 'calming-ooze', 'refine'],
  moveNames: { leech: 'Feed', 'calming-ooze': 'Soft Skin', refine: 'Glowing Lights' },
  signatureMove: phys('swallowing-skin', 'Swallowing Skin', 'Biological', 80, 100, [foe({ spe: -1 }, 30)]),
  ability: 'caretaker',
  eligibility: "A seafloor creature 70 km wide that mimics and cares for whatever lands on it.",
  dossier: {
    nickname: "The Caretaken",
    authors: "MisterBibs",
    images: [],
  },
} satisfies ScpDefinition
