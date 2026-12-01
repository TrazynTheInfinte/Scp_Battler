import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1030',
  name: 'SCP-1030',
  objectClass: 'Euclid',
  wave: 29,
  types: ['Mechanical', 'Temporal'],
  stats: { template: 'physicalBruiser' },
  moves: ['rotting-fist', 'roll-out', 'unmake', 'ram'],
  moveNames: { 'roll-out': 'Hose Whip', unmake: 'Grab New Parts', ram: 'Push Cart' },
  signatureMove: phys('rotting-fist', 'Rotting Fist', 'Temporal', 85, 100, [foe({ def: -1 }, 30)]),
  ability: 'replaceParts',
  eligibility: "A walking figure built from whatever is nearby, rotting its parts and grabbing new ones.",
  dossier: {
    nickname: "Anything Golem",
    authors: "Lasergoose",
    images: [],
  },
} satisfies ScpDefinition
