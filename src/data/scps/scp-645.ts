import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-645',
  name: 'SCP-645',
  objectClass: 'Euclid',
  wave: 20,
  types: ['Thaumic', 'Memetic'],
  stats: { template: 'mixedAttacker' },
  moves: ['truth-bite', 'smite', 'relentless-pursuit', 'lay-snare'],
  moveNames: { smite: 'Verdict', 'relentless-pursuit': 'Accusation', 'lay-snare': 'Hand in the Mouth' },
  signatureMove: phys('truth-bite', 'Truth Bite', 'Thaumic', 85, 100),
  ability: 'liarsTell',
  eligibility: "A marble face that bites off the hand of anyone who lies to it.",
  dossier: {
    nickname: "Mouth of Truth",
    authors: "Mezzo, Voct",
    images: [],
  },
} satisfies ScpDefinition
