import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-930',
  name: 'SCP-930',
  objectClass: 'Euclid',
  wave: 26,
  types: ['Kinetic', 'Thaumic'],
  stats: { template: 'fastPhysical' },
  moves: ['island-swarm', 'quick-strike', 'bone-saw', 'flank'],
  moveNames: { 'quick-strike': 'Dive Bomb', 'bone-saw': 'Peck', flank: 'Circle Overhead' },
  signatureMove: { ...phys('island-swarm', 'Island Swarm', 'Thaumic', 25, 100), hits: [2, 5] as const },
  ability: 'endlessGulls',
  eligibility: "An island whose countless predatory seagulls strip anyone who lands there.",
  dossier: {
    nickname: "Seagull Island",
    authors: "GrandEnder",
    images: [],
  },
} satisfies ScpDefinition
