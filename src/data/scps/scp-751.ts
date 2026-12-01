import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-751',
  name: 'SCP-751',
  objectClass: 'Euclid',
  wave: 23,
  types: ['Biological', 'Antimemetic'],
  stats: { template: 'mixedAttacker' },
  moves: ['organ-harvest', 'sedative', 'negative-space', 'tickle'],
  moveNames: { sedative: 'Anesthetic', 'negative-space': 'Go Numb', tickle: 'Squirm In' },
  signatureMove: { ...phys('organ-harvest', 'Organ Harvest', 'Biological', 70, 100), drain: 0.5 },
  ability: 'gelatinousBody',
  eligibility: "A jelly-like parasite that numbs its host and quietly eats their organs from inside.",
  dossier: {
    nickname: "Organ Eater",
    authors: "Dr Rath",
    images: [],
  },
} satisfies ScpDefinition
