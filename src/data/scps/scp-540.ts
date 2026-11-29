import { spec } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-540',
  name: 'SCP-540',
  objectClass: 'Safe',
  wave: 18,
  types: ['Kinetic', 'Thaumic'],
  stats: { template: 'slowSpecial' },
  moves: ['forest-blast', 'smite', 'lay-snare', 'blinding-light'],
  moveNames: { smite: 'Sudden Bloom', 'lay-snare': 'Minefield', 'blinding-light': 'Detonation Flash' },
  signatureMove: { ...spec('forest-blast', 'Forest Blast', 'Kinetic', 120, 100), charge: true },
  ability: 'liveOrdnance',
  eligibility: "Soviet bombs whose blast craters grow over with forest seconds after they go off.",
  dossier: {
    nickname: "Tannenbombs",
    authors: "Drewbear",
    images: [],
  },
} satisfies ScpDefinition
