import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1060',
  name: 'SCP-1060',
  objectClass: 'Euclid',
  wave: 29,
  types: ['Thaumic', 'Biological'],
  stats: { template: 'fastPhysical' },
  moves: ['night-flight', 'ambush', 'crimson-residue', 'blink'],
  moveNames: { ambush: 'Detach', 'crimson-residue': 'Lash', blink: 'By Day' },
  signatureMove: { ...phys('night-flight', 'Night Flight', 'Thaumic', 75, 100), drain: 0.5 },
  ability: 'twoLives',
  eligibility: "A nurse by day whose head detaches at night and flies off to feed, as in Malay folklore.",
  dossier: {
    nickname: "Penanggalan",
    authors: "Anonymous",
    images: [],
  },
} satisfies ScpDefinition
