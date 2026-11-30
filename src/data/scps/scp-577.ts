import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-577',
  name: 'SCP-577',
  objectClass: 'Euclid',
  wave: 19,
  types: ['Kinetic', 'Mechanical'],
  stats: { template: 'physicalBruiser' },
  moves: ['bullet-sphere', 'quick-strike', 'roll-out', 'lay-snare'],
  moveNames: { 'quick-strike': 'Ricochet', 'roll-out': 'Spin Up', 'lay-snare': 'Spent Casings' },
  signatureMove: { ...phys('bullet-sphere', 'Bullet Sphere', 'Kinetic', 25, 100), hits: [2, 5] as const },
  ability: 'whirlingRounds',
  eligibility: "A levitating, spinning sphere of bullets that fires on whoever gets close.",
  dossier: {
    nickname: "All Alone in the Moonlight",
    authors: "Dr Kondraki, MayD",
    images: [],
  },
} satisfies ScpDefinition
