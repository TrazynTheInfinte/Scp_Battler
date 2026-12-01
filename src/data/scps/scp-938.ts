import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-938',
  name: 'SCP-938',
  objectClass: 'Keter',
  wave: 26,
  types: ['Mechanical', 'Reality'],
  stats: { template: 'specialBruiser' },
  moves: ['lightning-strike', 'data-surge', 'overcharge', 'blinding-light'],
  moveNames: { 'data-surge': 'Power Surge', overcharge: 'Storm Front', 'blinding-light': 'Blackout' },
  signatureMove: spec('lightning-strike', 'Lightning Strike', 'Mechanical', 90, 90, [inflict('Burning', 20)]),
  ability: 'throughTheWires',
  eligibility: "A predatory living storm that slips into power grids and hunts the people inside one house.",
  dossier: {
    nickname: "Blood and Thunder",
    authors: "Adam Smascher",
    images: [],
  },
} satisfies ScpDefinition
