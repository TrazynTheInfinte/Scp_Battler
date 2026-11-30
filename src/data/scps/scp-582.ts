import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-582',
  name: 'SCP-582',
  objectClass: 'Keter',
  wave: 19,
  types: ['Memetic', 'Reality'],
  stats: { template: 'specialBruiser' },
  moves: ['rewritten-ending', 'refine', 'corrupt-file', 'turn-back-time'],
  moveNames: { refine: 'Plot Twist', 'corrupt-file': 'Rewrite', 'turn-back-time': 'Retcon' },
  signatureMove: spec('rewritten-ending', 'Rewritten Ending', 'Memetic', 85, 100, [foe({ spa: -1 }, 30)]),
  ability: 'toldTrue',
  eligibility: "An entity made of stories: anything written about it becomes true.",
  dossier: {
    nickname: "A Bundle of Stories",
    authors: "Djoric",
    images: [],
  },
} satisfies ScpDefinition
