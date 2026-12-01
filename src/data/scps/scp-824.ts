import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-824',
  name: 'SCP-824',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Biological', 'Temporal'],
  stats: { template: 'physicalBruiser' },
  moves: ['root-crush', 'corrosive-touch', 'leech', 'tickle'],
  moveNames: { 'corrosive-touch': 'Patient Grip', leech: 'Feed', tickle: 'Branch Sweep' },
  signatureMove: phys('root-crush', 'Root Crush', 'Biological', 90, 100, [foe({ spe: -1 }, 30)]),
  ability: 'hardwood',
  eligibility: "Slow-moving carnivorous trees that bend their trunks to seize and eat whatever comes near.",
  dossier: {
    nickname: "Active Weed Control",
    authors: "Akumeoy",
    images: [],
  },
} satisfies ScpDefinition
