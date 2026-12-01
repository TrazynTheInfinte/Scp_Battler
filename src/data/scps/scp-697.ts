import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-697',
  name: 'SCP-697',
  objectClass: 'Euclid',
  wave: 22,
  types: ['Biological', 'Reality'],
  stats: { template: 'slowSpecial' },
  moves: ['terraform', 'acidic-bile', 'refine', 'leech'],
  moveNames: { 'acidic-bile': 'Toxic Spill', refine: 'Sudden Bloom', leech: 'Root Drain' },
  signatureMove: spec('terraform', 'Terraform', 'Reality', 85, 100, [inflict('Stunned', 20)]),
  ability: 'overgrowth',
  eligibility: "Drums of an unknown chemical that turns any solid matter it touches into living plants.",
  dossier: {
    nickname: "Toxic Terraforming",
    authors: "Gargus",
    images: [],
  },
} satisfies ScpDefinition
