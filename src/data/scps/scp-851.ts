import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-851',
  name: 'SCP-851',
  objectClass: 'Euclid',
  wave: 25,
  types: ['Biological', 'Memetic'],
  stats: { template: 'fastSpecial' },
  moves: ['lullaby-hum', 'sedative', 'acidic-bile', 'dissonant-chord'],
  moveNames: { sedative: 'Sleepy Song', 'acidic-bile': 'Burrow In', 'dissonant-chord': 'Drone' },
  signatureMove: spec('lullaby-hum', 'Lullaby Hum', 'Memetic', 80, 100, [foe({ spd: -1 }, 30)]),
  ability: 'swarmFeast',
  eligibility: "Army ants that hum their prey to sleep, then burrow up through the ground to eat them.",
  dossier: {
    nickname: "Lullabugs",
    authors: "Salman Corbette",
    images: [],
  },
} satisfies ScpDefinition
