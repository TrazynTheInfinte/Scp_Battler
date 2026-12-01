import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1036',
  name: 'SCP-1036',
  objectClass: 'Euclid',
  wave: 29,
  types: ['Thaumic', 'Kinetic'],
  stats: { template: 'armoredStriker' },
  moves: ['nail-of-oath', 'ambush', 'quick-strike', 'flank'],
  moveNames: { ambush: 'Hunt the Wrongdoer', 'quick-strike': 'Charge', flank: 'Patient Vigil' },
  signatureMove: phys('nail-of-oath', 'Nail of Oath', 'Thaumic', 85, 100, [inflict('Bleeding', 30)]),
  ability: 'bristlingNails',
  eligibility: "Nail-studded Kongo nkondi figures that hunt down whoever broke the oaths sealed in them.",
  dossier: {
    nickname: "Nkondi",
    authors: "spikebrennan",
    images: [],
  },
} satisfies ScpDefinition
