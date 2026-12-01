import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-741',
  name: 'SCP-741',
  objectClass: 'Euclid',
  wave: 23,
  types: ['Mechanical', 'Temporal'],
  stats: { template: 'armoredStriker' },
  moves: ['ghost-torpedo', 'corrosive-touch', 'roll-out', 'lay-snare'],
  moveNames: { 'corrosive-touch': 'Rust Bloom', 'roll-out': 'Crash Dive', 'lay-snare': 'Depth Charges' },
  signatureMove: phys('ghost-torpedo', 'Ghost Torpedo', 'Mechanical', 90, 90, [inflict('Irradiated', 20)]),
  ability: 'pressureHull',
  eligibility: "A sunken Soviet missile submarine whose crew and weapons still seem to be on patrol.",
  dossier: {
    nickname: "Mysterious Russian Submarine",
    authors: "carriontrooper, logansorenssen, The Raven",
    images: [],
  },
} satisfies ScpDefinition
