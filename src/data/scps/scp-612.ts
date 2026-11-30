import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-612',
  name: 'SCP-612',
  objectClass: 'Euclid',
  wave: 19,
  types: ['Mechanical', 'Kinetic'],
  stats: { template: 'fastPhysical' },
  moves: ['live-wire', 'lay-snare', 'ram', 'crushing-jaws'],
  moveNames: { 'lay-snare': 'Tripwire', ram: 'Whip', 'crushing-jaws': 'Strangle' },
  signatureMove: phys('live-wire', 'Live Wire', 'Mechanical', 80, 100, [inflict('Burning', 20)]),
  ability: 'insulated',
  eligibility: "Cables that come alive to wrap around and strangle whoever is nearby.",
  dossier: {
    nickname: "Aggressive Cable",
    authors: "TroyL",
    images: [],
  },
} satisfies ScpDefinition
