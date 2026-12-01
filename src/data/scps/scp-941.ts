import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-941',
  name: 'SCP-941',
  objectClass: 'Euclid',
  wave: 26,
  types: ['Mechanical', 'Temporal'],
  stats: { template: 'fastPhysical' },
  moves: ['engine-fever', 'roll-out', 'flank', 'quick-strike'],
  moveNames: { 'roll-out': 'Swerve', flank: 'Stall Out', 'quick-strike': 'Lurch' },
  signatureMove: phys('engine-fever', 'Engine Fever', 'Mechanical', 80, 100, [inflict('Irradiated', 20)]),
  ability: 'catching',
  eligibility: "A virus of cars: infected vehicles shudder and stall, and spread it to every car they meet.",
  dossier: {
    nickname: "Sick of Motion",
    authors: "Leicontis, Anonymous",
    images: [],
  },
} satisfies ScpDefinition
