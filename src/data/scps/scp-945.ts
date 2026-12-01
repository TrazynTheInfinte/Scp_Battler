import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-945',
  name: 'SCP-945',
  objectClass: 'Euclid',
  wave: 26,
  types: ['Thaumic', 'Temporal'],
  stats: { template: 'support' },
  moves: ['shawabti-servants', 'turn-back-time', 'lay-snare', 'regenerate'],
  moveNames: { 'turn-back-time': 'Ancient Rite', 'lay-snare': 'Field Work', regenerate: 'Remold' },
  signatureMove: { ...phys('shawabti-servants', 'Shawabti Servants', 'Thaumic', 25, 100), hits: [2, 5] as const },
  ability: 'clayRanks',
  eligibility: "An Egyptian shawabti box that keeps filling itself with new clay servant figures.",
  dossier: {
    nickname: "Box of Shawabti",
    authors: "Sorts",
    images: [],
  },
} satisfies ScpDefinition
