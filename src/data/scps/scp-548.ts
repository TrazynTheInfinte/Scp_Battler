import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-548',
  name: 'SCP-548',
  objectClass: 'Euclid',
  wave: 18,
  types: ['Biological', 'Reality'],
  stats: { template: 'fastPhysical' },
  moves: ['frost-venom', 'quick-strike', 'unmake', 'lay-snare'],
  moveNames: { 'quick-strike': 'Lunge', unmake: 'Shatter', 'lay-snare': 'Frost Web' },
  signatureMove: phys('frost-venom', 'Frost Venom', 'Biological', 80, 100, [foe({ spe: -1 }, 30)]),
  ability: 'chillingPresence',
  eligibility: "A tarantula whose venom freezes living flesh solid.",
  dossier: {
    nickname: "Ice Spider",
    authors: "Dr_Fences, Photosynthetic",
    images: [],
  },
} satisfies ScpDefinition
