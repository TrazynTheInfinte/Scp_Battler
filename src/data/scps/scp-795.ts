import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-795',
  name: 'SCP-795',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Reality', 'Memetic'],
  stats: { template: 'fastSpecial' },
  moves: ['feline-whim', 'refine', 'corrupt-file', 'blinding-light'],
  moveNames: { refine: 'Purr', 'corrupt-file': 'Suggestion', 'blinding-light': 'Slow Blink' },
  signatureMove: spec('feline-whim', 'Feline Whim', 'Reality', 85, 100, [foe({ spd: -1 }, 30)]),
  ability: 'aloof',
  eligibility: "A black cat that can reshape any creature it sees and whisper suggestions into people’s minds.",
  dossier: {
    nickname: "Reality-Bending Cat",
    authors: "eric_h",
    images: [],
  },
} satisfies ScpDefinition
