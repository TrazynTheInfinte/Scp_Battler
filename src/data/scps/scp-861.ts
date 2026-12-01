import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-861',
  name: 'SCP-861',
  objectClass: 'Keter',
  wave: 25,
  types: ['Thaumic', 'Reality'],
  stats: { template: 'slowSpecial' },
  moves: ['violet-flame', 'smite', 'refine', 'dissonant-chord'],
  moveNames: { smite: 'Fallen Hymn', refine: 'Reform', 'dissonant-chord': 'Choir of the Fallen' },
  signatureMove: spec('violet-flame', 'Violet Flame', 'Thaumic', 85, 100, [inflict('Burning', 30)]),
  ability: 'endlessFlow',
  eligibility: "A living mass of water crowned with a cold violet flame that sings and spreads hallucinations.",
  dossier: {
    nickname: "A Fallen Angel",
    authors: "Unknown Author, Anborough, Dexanote",
    images: [],
  },
} satisfies ScpDefinition
