import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-799',
  name: 'SCP-799',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Biological', 'Antimemetic'],
  stats: { template: 'support' },
  moves: ['smother', 'sedative', 'leech', 'negative-space'],
  moveNames: { sedative: 'Warm and Cozy', leech: 'Digest', 'negative-space': 'Soft Dark' },
  signatureMove: phys('smother', 'Smother', 'Biological', 75, 100, [inflict('Stunned', 20)]),
  ability: 'softFibres',
  eligibility: "Soft, warm living blankets that wrap around sleepers and slowly digest them.",
  dossier: {
    nickname: "Carnivorous Blanket",
    authors: "Photosynthetic",
    images: [],
  },
} satisfies ScpDefinition
