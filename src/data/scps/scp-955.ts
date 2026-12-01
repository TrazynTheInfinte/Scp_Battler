import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-955',
  name: 'SCP-955',
  objectClass: 'Safe',
  wave: 27,
  types: ['Memetic', 'Kinetic'],
  stats: { template: 'fastPhysical' },
  moves: ['corrosive-mucus', 'contagious-joy', 'tickle', 'quick-strike'],
  moveNames: { 'contagious-joy': 'Silly Dance', tickle: 'Wiggle', 'quick-strike': 'Scuttle' },
  signatureMove: phys('corrosive-mucus', 'Corrosive Mucus', 'Biological', 80, 100, [foe({ def: -1 }, 30)]),
  ability: 'sillyFace',
  eligibility: "Goofy-looking many-legged creatures that spray corrosive mucus when frightened.",
  dossier: {
    nickname: "Mr. Sillybug",
    authors: "spikebrennan",
    images: [],
  },
} satisfies ScpDefinition
