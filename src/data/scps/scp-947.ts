import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-947',
  name: 'SCP-947',
  objectClass: 'Keter',
  wave: 27,
  types: ['Memetic', 'Antimemetic'],
  stats: { template: 'specialBruiser' },
  moves: ['naff-off', 'corrupt-file', 'dissonant-chord', 'memory-hole'],
  moveNames: { 'corrupt-file': 'Go Viral', 'dissonant-chord': 'Swear Storm', 'memory-hole': 'Replace Every Word' },
  signatureMove: spec('naff-off', 'Naff Off', 'Memetic', 85, 100, [foe({ spa: -1 }, 30)]),
  ability: 'catchy',
  eligibility: "A contagious swear word that rewrites the vocabulary of everyone who hears or reads it.",
  dossier: {
    nickname: "Son of a [EXPLETIVE REDACTED]",
    authors: "A Random Day",
    images: [],
  },
} satisfies ScpDefinition
