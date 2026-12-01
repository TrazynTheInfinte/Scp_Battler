import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-808',
  name: 'SCP-808',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Mechanical', 'Memetic'],
  stats: { template: 'slowSpecial' },
  moves: ['iron-hymn', 'dissonant-chord', 'gear-grind', 'smite'],
  moveNames: { 'dissonant-chord': 'Grinding Chorus', 'gear-grind': 'Clockwork Psalm', smite: 'Hymn to the Broken God' },
  signatureMove: spec('iron-hymn', 'Iron Hymn', 'Mechanical', 85, 100, [foe({ spa: -1 }, 30)]),
  ability: 'deafeningChorus',
  eligibility: "A sixteen-metre clockwork organ that sings deafening hymns to the Broken God.",
  dossier: {
    nickname: "The Mechanical Choir",
    authors: "Dexanote",
    images: [],
  },
} satisfies ScpDefinition
