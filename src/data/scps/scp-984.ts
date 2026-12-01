import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-984',
  name: 'SCP-984',
  objectClass: 'Safe',
  wave: 27,
  types: ['Thaumic', 'Antimemetic'],
  stats: { template: 'wall' },
  moves: ['occupied', 'lay-snare', 'obscure', 'ambush'],
  moveNames: { 'lay-snare': 'Locked Stall', obscure: 'Lights Out', ambush: 'Under the Door' },
  signatureMove: phys('occupied', 'Occupied', 'Thaumic', 80, 100),
  ability: 'soundproofed',
  eligibility: "A public restroom where, with the lights out and one stall locked, something comes for the occupant.",
  dossier: {
    nickname: "A Public Restroom",
    authors: "Akumeoy",
    images: [],
  },
} satisfies ScpDefinition
