import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-688',
  name: 'SCP-688',
  objectClass: 'Euclid',
  wave: 21,
  types: ['Biological', 'Antimemetic'],
  stats: { template: 'fastPhysical' },
  moves: ['lamprey-bite', 'blink', 'ambush', 'quick-strike'],
  moveNames: { blink: 'Into the Wall', ambush: 'From the Hole', 'quick-strike': 'Latch' },
  signatureMove: { ...phys('lamprey-bite', 'Lamprey Bite', 'Biological', 70, 100), drain: 0.5 },
  ability: 'holeDweller',
  eligibility: "Eyeless lamprey-like predators that live in holes in walls and drag prey inside.",
  dossier: {
    nickname: "Hole Dwellers",
    authors: "sandrewswann",
    images: [],
  },
} satisfies ScpDefinition
