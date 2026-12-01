import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-831',
  name: 'SCP-831',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Mechanical', 'Biological'],
  stats: { template: 'fastPhysical' },
  moves: ['tiny-tools', 'roll-out', 'tickle', 'lay-snare'],
  moveNames: { 'roll-out': 'Haul', tickle: 'Chew', 'lay-snare': 'Booby Trap' },
  signatureMove: { ...phys('tiny-tools', 'Tiny Tools', 'Mechanical', 25, 100), hits: [2, 5] as const },
  ability: 'gnawing',
  eligibility: "Tool-using termites that build machines, traps and weapons to defend their colony.",
  dossier: {
    nickname: "Tinkerbug",
    authors: "spikebrennan",
    images: [],
  },
} satisfies ScpDefinition
