import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-986',
  name: 'SCP-986',
  objectClass: 'Euclid',
  wave: 28,
  types: ['Antimemetic', 'Reality'],
  stats: { template: 'physicalBruiser' },
  moves: ['long-reach', 'blink', 'ambush', 'bone-saw'],
  moveNames: { blink: 'Bend the Light', ambush: 'Out of Sight', 'bone-saw': 'Big Hands' },
  signatureMove: phys('long-reach', 'Long Reach', 'Antimemetic', 85, 100),
  ability: 'lightBender',
  eligibility: "A gaunt, light-bending giant with enormous hands, known only from one family’s disappearance.",
  dossier: {
    nickname: "Leave It Mellow",
    authors: "Dr Balthazaar",
    images: [],
  },
} satisfies ScpDefinition
