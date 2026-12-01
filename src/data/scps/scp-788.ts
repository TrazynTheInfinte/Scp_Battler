import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-788',
  name: 'SCP-788',
  objectClass: 'Euclid',
  wave: 23,
  types: ['Kinetic', 'Reality'],
  stats: { template: 'physicalBruiser' },
  moves: ['magma-splash', 'unmake', 'roll-out', 'corrosive-touch'],
  moveNames: { unmake: 'Melt Through', 'roll-out': 'Thrash', 'corrosive-touch': 'Cooling Crust' },
  signatureMove: phys('magma-splash', 'Magma Splash', 'Reality', 85, 100, [inflict('Burning', 30)]),
  ability: 'moltenBody',
  eligibility: "A three-metre carp made entirely of molten rock, swimming through lava like a pond.",
  dossier: {
    nickname: "Magma Carp",
    authors: "Aelanna",
    images: [],
  },
} satisfies ScpDefinition
