import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-708',
  name: 'SCP-708',
  objectClass: 'Euclid',
  wave: 22,
  types: ['Mechanical', 'Memetic'],
  stats: { template: 'armoredStriker' },
  moves: ['lift-and-drop', 'ram', 'relentless-pursuit', 'roll-out'],
  moveNames: { ram: 'Pallet Ram', 'relentless-pursuit': 'Seek Something Heavy', 'roll-out': 'Reverse Beeping' },
  signatureMove: phys('lift-and-drop', 'Lift and Drop', 'Mechanical', 90, 90),
  ability: 'compulsiveLifting',
  eligibility: "A forklift that compels its operators to lift everything in sight, and some of them to kill the rest.",
  dossier: {
    nickname: "The Big Orange Forklift",
    authors: "Frank Horrigan",
    images: [],
  },
} satisfies ScpDefinition
