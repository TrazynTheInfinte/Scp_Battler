import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-919',
  name: 'SCP-919',
  objectClass: 'Safe',
  wave: 26,
  types: ['Memetic', 'Reality'],
  stats: { template: 'fastSpecial' },
  moves: ['dont-leave-me', 'dissonant-chord', 'blinding-light', 'refine'],
  moveNames: { 'dissonant-chord': 'Hysterical Scream', 'blinding-light': 'Reflection', refine: 'Shatter' },
  signatureMove: spec('dont-leave-me', "Don't Leave Me", 'Memetic', 80, 100, [foe({ spe: -1 }, 30)]),
  ability: 'shatteredGlass',
  eligibility: "A mirror whose reflection breaks free, begs you not to leave, and screams itself apart when you do.",
  dossier: {
    nickname: "Needy Mirror",
    authors: "Lat Ware",
    images: [],
  },
} satisfies ScpDefinition
