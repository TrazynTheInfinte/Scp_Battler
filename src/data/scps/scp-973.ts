import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-973',
  name: 'SCP-973',
  objectClass: 'Euclid',
  wave: 27,
  types: ['Mechanical', 'Thaumic'],
  stats: { template: 'fastPhysical' },
  moves: ['pull-over', 'relentless-pursuit', 'roll-out', 'ambush'],
  moveNames: { 'relentless-pursuit': 'Hot Pursuit', 'roll-out': 'Ram the Bumper', ambush: 'Speed Trap' },
  signatureMove: { ...phys('pull-over', 'Pull Over', 'Mechanical', 70, 100), priority: 1 },
  ability: 'siren',
  eligibility: "A ghostly 1970s state trooper and cruiser that pull drivers over, and the drivers never leave.",
  dossier: {
    nickname: "Smokey",
    authors: "Djoric",
    images: [],
  },
} satisfies ScpDefinition
