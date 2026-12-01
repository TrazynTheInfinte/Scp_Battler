import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-667',
  name: 'SCP-667',
  objectClass: 'Keter',
  wave: 21,
  types: ['Biological', 'Memetic'],
  stats: { template: 'support' },
  moves: ['fairy-swarm', 'sedative', 'leech', 'contagious-joy'],
  moveNames: { sedative: 'Sweet Nectar', leech: 'Root Feed', 'contagious-joy': 'Fairy Dance' },
  signatureMove: spec('fairy-swarm', 'Fairy Swarm', 'Biological', 80, 100, [inflict('Stunned', 20)]),
  ability: 'overgrowth',
  eligibility: "Kudzu vines tended by hostile, beautiful fairy-like insects that lure and devour people.",
  dossier: {
    nickname: "Fairy Kudzu",
    authors: "Smapti",
    images: [],
  },
} satisfies ScpDefinition
