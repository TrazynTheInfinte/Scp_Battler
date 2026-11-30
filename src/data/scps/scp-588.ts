import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-588',
  name: 'SCP-588',
  objectClass: 'Safe',
  wave: 19,
  types: ['Mechanical', 'Memetic'],
  stats: { template: 'mixedAttacker' },
  moves: ['devour-change', 'gear-grind', 'roll-out', 'lay-snare'],
  moveNames: { 'gear-grind': 'Spinning Edge', 'roll-out': 'Roll Away', 'lay-snare': 'Loose Change' },
  signatureMove: { ...phys('devour-change', 'Devour Change', 'Mechanical', 75, 100), drain: 0.5 },
  ability: 'selfReplicating',
  eligibility: "A quarter that eats metal, and people, and grows with every meal.",
  dossier: {
    nickname: "A Voracious Coin",
    authors: "Dr Grangan",
    images: [],
  },
} satisfies ScpDefinition
