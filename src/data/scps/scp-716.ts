import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-716',
  name: 'SCP-716',
  objectClass: 'Euclid',
  wave: 22,
  types: ['Mechanical', 'Reality'],
  stats: { template: 'armoredStriker' },
  moves: ['last-stop', 'ram', 'roll-out', 'unmake'],
  moveNames: { ram: 'Full Steam', 'roll-out': 'Endless Cars', unmake: 'Spatial Fold' },
  signatureMove: phys('last-stop', 'Last Stop', 'Mechanical', 85, 100, [inflict('Irradiated', 30)]),
  ability: 'selfRepairingBody',
  eligibility: "A rusted, radioactive train that repairs itself and holds more cars inside than out.",
  dossier: {
    nickname: "The Train",
    authors: "Dr Gears",
    images: [],
  },
} satisfies ScpDefinition
