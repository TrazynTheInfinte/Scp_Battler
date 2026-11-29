import { spec } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-538',
  name: 'SCP-538',
  objectClass: 'Euclid',
  wave: 18,
  types: ['Antimemetic', 'Reality'],
  stats: { template: 'fastSpecial' },
  moves: ['shadow-feed', 'obscure', 'negative-space', 'memory-hole'],
  moveNames: { obscure: 'Swallow the Light', 'negative-space': 'Shadow Web', 'memory-hole': 'Fade Out' },
  signatureMove: { ...spec('shadow-feed', 'Shadow Feed', 'Antimemetic', 75, 100), drain: 0.5 },
  ability: 'intangibleShadows',
  eligibility: "Living spider shadows that latch onto the shadows of living things and feed on them.",
  dossier: {
    nickname: "Shadow Spiders",
    authors: "evictedSaint",
    images: [],
  },
} satisfies ScpDefinition
