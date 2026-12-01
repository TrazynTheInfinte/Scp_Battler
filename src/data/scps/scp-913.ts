import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-913',
  name: 'SCP-913',
  objectClass: 'Euclid',
  wave: 25,
  types: ['Reality', 'Kinetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['devour-everything', 'crushing-jaws', 'unmake', 'flank'],
  moveNames: { 'crushing-jaws': 'Big Bite', unmake: 'Digest Anything', flank: 'Two-Hour Hunger' },
  signatureMove: { ...phys('devour-everything', 'Devour Everything', 'Reality', 75, 100), drain: 0.5 },
  ability: 'fastMetabolism',
  eligibility: "A man whose metabolism, if he goes unfed, drives him to eat any matter in sight.",
  dossier: {
    nickname: "Mr. Hungry",
    authors: "Dexanote, Salman Corbette",
    images: [],
  },
} satisfies ScpDefinition
