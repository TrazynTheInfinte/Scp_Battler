import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-534',
  name: 'SCP-534',
  objectClass: 'Euclid',
  wave: 18,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'mixedAttacker' },
  moves: ['white-cell-swarm', 'leech', 'crimson-residue', 'ram'],
  moveNames: { leech: 'Red Cell Siphon', 'crimson-residue': 'Clot', ram: 'Platelet Plug' },
  signatureMove: { ...phys('white-cell-swarm', 'White Cell Swarm', 'Biological', 25, 100), hits: [2, 5] as const },
  ability: 'immuneResponse',
  eligibility: "Human blood cells grown hundreds of times too big, hunting together like an immune system.",
  dossier: {
    nickname: "Misplaced Blood",
    authors: "Salman Corbette",
    images: [],
  },
} satisfies ScpDefinition
