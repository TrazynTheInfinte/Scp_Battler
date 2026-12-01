import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-790',
  name: 'SCP-790',
  objectClass: 'Euclid',
  wave: 23,
  types: ['Biological', 'Thaumic'],
  stats: { template: 'mixedAttacker' },
  moves: ['blood-tide', 'blood-ink', 'leech', 'regenerate'],
  moveNames: { 'blood-ink': 'Blood Spray', leech: 'Draw Blood', regenerate: 'Clot' },
  signatureMove: phys('blood-tide', 'Blood Tide', 'Biological', 80, 100, [inflict('Bleeding', 30)]),
  ability: 'livingBlood',
  eligibility: "Living blood that turns its host into more of itself and lashes out at anyone nearby.",
  dossier: {
    nickname: "Blood?",
    authors: "UtterlyUseless",
    images: [],
  },
} satisfies ScpDefinition
