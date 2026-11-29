import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-571',
  name: 'SCP-571',
  objectClass: 'Keter',
  wave: 18,
  types: ['Memetic', 'Antimemetic'],
  stats: { template: 'specialBruiser' },
  moves: ['infectious-pattern', 'corrupt-file', 'memory-hole', 'dissonant-chord'],
  moveNames: { 'corrupt-file': 'Rearrange', 'memory-hole': 'Unsee', 'dissonant-chord': 'Scribble' },
  signatureMove: spec('infectious-pattern', 'Infectious Pattern', 'Memetic', 80, 100, [inflict('Stunned', 20)]),
  ability: 'propagating',
  eligibility: "A pattern of scribbles that compels whoever sees it to copy it and spread it.",
  dossier: {
    nickname: "Self-Propagating Infectious Pattern",
    authors: "seisatsu, thedeadlymoose",
    images: [],
  },
} satisfies ScpDefinition
