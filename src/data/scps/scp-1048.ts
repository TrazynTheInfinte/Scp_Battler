import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1048',
  name: 'SCP-1048',
  objectClass: 'Safe',
  wave: 29,
  types: ['Memetic', 'Thaumic'],
  stats: { template: 'fastPhysical' },
  moves: ['build-a-copy', 'contagious-joy', 'quick-strike', 'bone-saw'],
  moveNames: { 'contagious-joy': 'Big Hug', 'quick-strike': 'Hop', 'bone-saw': 'Stitch Up' },
  signatureMove: { ...phys('build-a-copy', 'Build-a-Copy', 'Thaumic', 25, 100), hits: [2, 5] as const },
  ability: 'endearing',
  eligibility: "An affectionate teddy bear that secretly builds more bears out of whatever it can find.",
  dossier: {
    nickname: "Builder Bear",
    authors: "trennerdios",
    images: [],
  },
} satisfies ScpDefinition
