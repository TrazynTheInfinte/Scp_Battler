import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1026',
  name: 'SCP-1026',
  objectClass: 'Safe',
  wave: 28,
  types: ['Memetic', 'Antimemetic'],
  stats: { template: 'fastSpecial' },
  moves: ['familiar-face', 'corrupt-file', 'negative-space', 'refine'],
  moveNames: { 'corrupt-file': 'Trust Me', 'negative-space': 'Unseen Truth', refine: 'Close Embrace' },
  signatureMove: spec('familiar-face', 'Familiar Face', 'Memetic', 80, 100, [foe({ atk: -1 }, 30)]),
  ability: 'disarming',
  eligibility: "An entity everyone who sees it is certain is a trusted friend or family member.",
  dossier: {
    nickname: "Someone You Know",
    authors: "Doctor Borre",
    images: [],
  },
} satisfies ScpDefinition
