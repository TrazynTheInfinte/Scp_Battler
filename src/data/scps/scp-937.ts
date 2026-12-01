import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-937',
  name: 'SCP-937',
  objectClass: 'Safe',
  wave: 26,
  types: ['Biological', 'Thaumic'],
  stats: { template: 'support' },
  moves: ['fruit-swarm', 'leech', 'regenerate', 'lay-snare'],
  moveNames: { leech: 'Strangle', regenerate: 'Ripen', 'lay-snare': 'Fig Roots' },
  signatureMove: { ...phys('fruit-swarm', 'Fruit Swarm', 'Biological', 25, 100), hits: [2, 5] as const },
  ability: 'stranglerRoots',
  eligibility: "A strangler fig whose fruit hatch as insects that walk off to find new hosts.",
  dossier: {
    nickname: "Walking Sticks",
    authors: "MisterFlames",
    images: [],
  },
} satisfies ScpDefinition
