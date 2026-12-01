import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-848',
  name: 'SCP-848',
  objectClass: 'Euclid',
  wave: 25,
  types: ['Thaumic', 'Reality'],
  stats: { template: 'wall' },
  moves: ['silk-snare', 'lay-snare', 'bone-saw', 'blink'],
  moveNames: { 'lay-snare': 'Spin Web', 'bone-saw': 'Fangs', blink: 'Slip Between' },
  signatureMove: phys('silk-snare', 'Silk Snare', 'Reality', 75, 100, [foe({ spe: -1 }, 50)]),
  ability: 'webBetweenWorlds',
  eligibility: "Golden orb-weavers whose webs stretch into other dimensions and catch whatever comes through.",
  dossier: {
    nickname: "Interdimensional Spider Web",
    authors: "Aelanna",
    images: [],
  },
} satisfies ScpDefinition
