import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-882',
  name: 'SCP-882',
  objectClass: 'Euclid',
  wave: 25,
  types: ['Mechanical', 'Memetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['grinding-gears', 'roll-out', 'contagious-joy', 'relentless-pursuit'],
  moveNames: { 'roll-out': 'Pulley Lash', 'contagious-joy': 'Compulsion', 'relentless-pursuit': 'Draw Closer' },
  signatureMove: phys('grinding-gears', 'Grinding Gears', 'Mechanical', 85, 100, [inflict('Bleeding', 30)]),
  ability: 'metalBond',
  eligibility: "A silent heap of moving gears that pulls people in and fuses any metal that touches it.",
  dossier: {
    nickname: "A Machine",
    authors: "Dr Gears",
    images: [],
  },
} satisfies ScpDefinition
