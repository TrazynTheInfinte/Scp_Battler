import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-885',
  name: 'SCP-885',
  objectClass: 'Euclid',
  wave: 25,
  types: ['Reality', 'Antimemetic'],
  stats: { template: 'fastSpecial' },
  moves: ['void-pull', 'negative-space', 'overcharge', 'memory-hole'],
  moveNames: { 'negative-space': 'Airless', overcharge: 'Implosion', 'memory-hole': 'Silence' },
  signatureMove: spec('void-pull', 'Void Pull', 'Reality', 80, 100, [foe({ spe: -1 }, 30)]),
  ability: 'perfectVacuum',
  eligibility: "A living cloud of vacuum that empties the air and water from wherever it drifts.",
  dossier: {
    nickname: "Living Vacuum",
    authors: "zaratustra",
    images: [],
  },
} satisfies ScpDefinition
