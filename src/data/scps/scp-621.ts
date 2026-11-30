import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-621',
  name: 'SCP-621',
  objectClass: 'Euclid',
  wave: 20,
  types: ['Memetic', 'Biological'],
  stats: { template: 'support' },
  moves: ['hypnotic-bloom', 'sedative', 'leech', 'corrupt-file'],
  moveNames: { sedative: 'Sweet Scent', leech: 'Root Drain', 'corrupt-file': 'Swaying Petals' },
  signatureMove: spec('hypnotic-bloom', 'Hypnotic Bloom', 'Memetic', 75, 100, [inflict('Stunned', 20)]),
  ability: 'entrancing',
  eligibility: "Invasive glowing flowers that hypnotise people into feeding and tending them.",
  dossier: {
    nickname: "Hypnobulbs",
    authors: "Spaztique",
    images: [],
  },
} satisfies ScpDefinition
