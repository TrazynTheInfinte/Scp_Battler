import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-647',
  name: 'SCP-647',
  objectClass: 'Euclid',
  wave: 20,
  types: ['Reality', 'Kinetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['swallow-whole', 'crushing-jaws', 'ram', 'unmake'],
  moveNames: { 'crushing-jaws': 'Cardboard Jaws', ram: 'Lunge', unmake: 'Fold Up' },
  signatureMove: phys('swallow-whole', 'Swallow Whole', 'Reality', 85, 100),
  ability: 'shapeshift',
  eligibility: "A cardboard box that changes shape to lure people close, then eats them.",
  dossier: {
    nickname: "Hungry Box",
    authors: "Flux, Mistbourne",
    images: [],
  },
} satisfies ScpDefinition
