import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-770',
  name: 'SCP-770',
  objectClass: 'Keter',
  wave: 23,
  types: ['Temporal', 'Biological'],
  stats: { template: 'slowSpecial' },
  moves: ['fission-bloom', 'decay', 'acidic-bile', 'calming-ooze'],
  moveNames: { decay: 'Half-Life', 'acidic-bile': 'Slime Film', 'calming-ooze': 'Absorb Isotopes' },
  signatureMove: spec('fission-bloom', 'Fission Bloom', 'Temporal', 85, 100, [inflict('Irradiated', 30)]),
  ability: 'heavyIsotopes',
  eligibility: "A slime mould that breathes by nuclear fission, spreading over anything heavier than iron.",
  dossier: {
    nickname: "Nuclear Slime",
    authors: "Dr_Madd",
    images: [],
  },
} satisfies ScpDefinition
