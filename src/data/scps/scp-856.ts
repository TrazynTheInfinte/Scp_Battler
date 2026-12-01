import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-856',
  name: 'SCP-856',
  objectClass: 'Euclid',
  wave: 25,
  types: ['Kinetic', 'Thaumic'],
  stats: { template: 'fastPhysical' },
  moves: ['river-pounce', 'crushing-jaws', 'ambush', 'flank'],
  moveNames: { 'crushing-jaws': 'Maul', ambush: 'From the Water', flank: 'Undertow' },
  signatureMove: phys('river-pounce', 'River Pounce', 'Thaumic', 85, 100, [inflict('Bleeding', 20)]),
  ability: 'riverBody',
  eligibility: "A lion-shaped entity bound to a stretch of river that attacks anyone who touches the water.",
  dossier: {
    nickname: "Leopotamus",
    authors: "bleggs",
    images: [],
  },
} satisfies ScpDefinition
