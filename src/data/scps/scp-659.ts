import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-659',
  name: 'SCP-659',
  objectClass: 'Keter',
  wave: 21,
  types: ['Memetic', 'Biological'],
  stats: { template: 'fastSpecial' },
  moves: ['flock-mind', 'blinding-light', 'corrupt-file', 'flank'],
  moveNames: { 'blinding-light': 'Mirror Flash', 'corrupt-file': 'Outwit', flank: 'Wading Strike' },
  signatureMove: spec('flock-mind', 'Flock Mind', 'Memetic', 80, 100, [foe({ spd: -1 }, 30)]),
  ability: 'flockWits',
  eligibility: "Heron-like birds that pool their intelligence as a flock and escape any cage built for them.",
  dossier: {
    nickname: "Communal Avian Intelligence",
    authors: "DStecks",
    images: [],
  },
} satisfies ScpDefinition
