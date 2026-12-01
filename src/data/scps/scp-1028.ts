import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1028',
  name: 'SCP-1028',
  objectClass: 'Safe',
  wave: 29,
  types: ['Memetic', 'Kinetic'],
  stats: { template: 'fastSpecial' },
  moves: ['murmuration', 'dissonant-chord', 'corrupt-file', 'refine'],
  moveNames: { 'dissonant-chord': 'Birdsong', 'corrupt-file': 'Mindwarp', refine: 'Iridescence' },
  signatureMove: spec('murmuration', 'Murmuration', 'Memetic', 80, 100, [inflict('Amnesiac', 20)]),
  ability: 'hypnoticFlock',
  eligibility: "Iridescent starlings whose swirling flocks scramble the minds of anyone watching.",
  dossier: {
    nickname: "Mindwarp Murmuration",
    authors: "Tara Unknown",
    images: [],
  },
} satisfies ScpDefinition
