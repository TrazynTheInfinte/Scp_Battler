import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-705',
  name: 'SCP-705',
  objectClass: 'Safe',
  wave: 22,
  types: ['Reality', 'Mechanical'],
  stats: { template: 'physicalBruiser' },
  moves: ['toy-soldiers', 'roll-out', 'unmake', 'quick-strike'],
  moveNames: { 'roll-out': 'Tank Treads', unmake: 'Reshape', 'quick-strike': 'Rifle Pop' },
  signatureMove: { ...phys('toy-soldiers', 'Toy Soldiers', 'Reality', 25, 100), hits: [2, 5] as const },
  ability: 'squishyFrame',
  eligibility: "Self-molding modeling clay that sculpts itself into tiny soldiers, tanks and planes and goes to war.",
  dossier: {
    nickname: "Militaristic Play-Doh",
    authors: "Dr Kondraki",
    images: [],
  },
} satisfies ScpDefinition
