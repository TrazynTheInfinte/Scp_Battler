import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-754',
  name: 'SCP-754',
  objectClass: 'Euclid',
  wave: 23,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'wall' },
  moves: ['overgrow', 'lay-snare', 'leech', 'tickle'],
  moveNames: { 'lay-snare': 'Creeping Tendrils', leech: 'Root In', tickle: 'Tangle' },
  signatureMove: phys('overgrow', 'Overgrow', 'Biological', 75, 100, [foe({ spe: -1 }, 50)]),
  ability: 'thornedVines',
  eligibility: "A red bindweed that grows metres per hour over anything, strangling what it covers.",
  dossier: {
    nickname: "Illustrated Climbing Vine",
    authors: "karajade",
    images: [],
  },
} satisfies ScpDefinition
