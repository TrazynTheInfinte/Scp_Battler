import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-929',
  name: 'SCP-929',
  objectClass: 'Euclid',
  wave: 26,
  types: ['Memetic', 'Reality'],
  stats: { template: 'fastPhysical' },
  moves: ['brood-parasite', 'unmake', 'quick-strike', 'contagious-joy'],
  moveNames: { unmake: 'True Form', 'quick-strike': 'Hatchling Peck', 'contagious-joy': 'Mimic' },
  signatureMove: phys('brood-parasite', 'Brood Parasite', 'Memetic', 80, 100, [foe({ atk: -1 }, 30)]),
  ability: 'nestTheft',
  eligibility: "A shapeshifter that becomes the young of whatever it finds, until it is threatened.",
  dossier: {
    nickname: "The Cuckoo",
    authors: "Tanhony",
    images: [],
  },
} satisfies ScpDefinition
