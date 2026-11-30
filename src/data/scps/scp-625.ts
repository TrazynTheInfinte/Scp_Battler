import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-625',
  name: 'SCP-625',
  objectClass: 'Euclid',
  wave: 20,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'fastPhysical' },
  moves: ['ankle-swarm', 'quick-strike', 'crushing-jaws', 'ambush'],
  moveNames: { 'quick-strike': 'Nip', 'crushing-jaws': 'Gnaw', ambush: 'Night Raid' },
  signatureMove: { ...phys('ankle-swarm', 'Ankle Swarm', 'Biological', 25, 100), hits: [2, 5] as const },
  ability: 'underfoot',
  eligibility: "Patchwork rodents that swarm at night and go for the ankles.",
  dossier: {
    nickname: "Anklebiters",
    authors: "Dr Kondraki, Akumeoy",
    images: [],
  },
} satisfies ScpDefinition
