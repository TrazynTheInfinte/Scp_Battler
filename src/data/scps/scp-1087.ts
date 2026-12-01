import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1087',
  name: 'SCP-1087',
  objectClass: 'Safe',
  wave: 29,
  types: ['Biological', 'Memetic'],
  stats: { template: 'fastPhysical' },
  moves: ['tarsier-bite', 'quick-strike', 'contagious-joy', 'ambush'],
  moveNames: { 'quick-strike': 'Leap', 'contagious-joy': 'Big Eyes', ambush: 'Night Watch' },
  signatureMove: phys('tarsier-bite', 'Tarsier Bite', 'Biological', 75, 100, [inflict('Bleeding', 30)]),
  ability: 'pheromoneMark',
  eligibility: "A white tarsier whose bite makes victims give off a scent that draws every predator nearby.",
  dossier: {
    nickname: "White Tarsier",
    authors: "Eskobar",
    images: [],
  },
} satisfies ScpDefinition
