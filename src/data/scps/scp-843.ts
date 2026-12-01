import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-843',
  name: 'SCP-843',
  objectClass: 'Euclid',
  wave: 25,
  types: ['Kinetic', 'Temporal'],
  stats: { template: 'physicalBruiser' },
  moves: ['sudden-sprout', 'ram', 'flank', 'roll-out'],
  moveNames: { ram: 'Headbutt', flank: 'Trample', 'roll-out': 'Stampede' },
  signatureMove: phys('sudden-sprout', 'Sudden Sprout', 'Temporal', 85, 100, [foe({ def: -1 }, 20)]),
  ability: 'grazing',
  eligibility: "Painted lima beans that sprout into plant-matter cattle, which grow fast and turn hostile.",
  dossier: {
    nickname: "\"Cow Seeds\"",
    authors: "teaflower",
    images: [],
  },
} satisfies ScpDefinition
