import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-617',
  name: 'SCP-617',
  objectClass: 'Euclid',
  wave: 20,
  types: ['Kinetic', 'Memetic'],
  stats: { template: 'armoredStriker' },
  moves: ['zipper-bite', 'contagious-joy', 'ram', 'quick-strike'],
  moveNames: { 'contagious-joy': 'Cute Little Rock', ram: 'Roll Over', 'quick-strike': 'Snap' },
  signatureMove: phys('zipper-bite', 'Zipper Bite', 'Kinetic', 85, 100),
  ability: 'hungryRock',
  eligibility: "Granite pet rocks that unzip into toothy mouths and eat their owners.",
  dossier: {
    nickname: "Pet Rocks",
    authors: "SpoonOfEvil",
    images: [],
  },
} satisfies ScpDefinition
