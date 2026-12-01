import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-813',
  name: 'SCP-813',
  objectClass: 'Keter',
  wave: 24,
  types: ['Mechanical', 'Reality'],
  stats: { template: 'slowSpecial' },
  moves: ['shard-whisper', 'data-surge', 'memory-hole', 'refine'],
  moveNames: { 'data-surge': 'Clockwork Logic', 'memory-hole': 'Rewire', refine: 'Refraction' },
  signatureMove: spec('shard-whisper', 'Shard Whisper', 'Mechanical', 85, 100, [inflict('Amnesiac', 30)]),
  ability: 'unbreakableGlass',
  eligibility: "A glass sphere full of microscopic clockwork that rewires the minds of those who handle its shards.",
  dossier: {
    nickname: "Glass Shard",
    authors: "Agent Kramer, Anborough",
    images: [],
  },
} satisfies ScpDefinition
