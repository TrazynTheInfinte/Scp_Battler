import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-668',
  name: 'SCP-668',
  objectClass: 'Euclid',
  wave: 21,
  types: ['Memetic', 'Thaumic'],
  stats: { template: 'fastPhysical' },
  moves: ['nobody-came', 'quick-strike', 'ambush', 'weep'],
  moveNames: { 'quick-strike': 'Slash', ambush: 'Stab', weep: 'Look Away' },
  signatureMove: phys('nobody-came', 'Nobody Came', 'Memetic', 85, 100, [inflict('Bleeding', 30)]),
  ability: 'bystanderEffect',
  eligibility: "A chef's knife: while it is used to hurt someone, every witness does nothing to help.",
  dossier: {
    nickname: "13\" Chef's Knife",
    authors: "DrClef",
    images: [],
  },
} satisfies ScpDefinition
