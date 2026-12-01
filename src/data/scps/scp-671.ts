import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-671',
  name: 'SCP-671',
  objectClass: 'Euclid',
  wave: 21,
  types: ['Biological', 'Reality'],
  stats: { template: 'fastPhysical' },
  moves: ['disassemble', 'tickle', 'unmake', 'regenerate'],
  moveNames: { tickle: 'Swarm Over', unmake: 'Strip to Parts', regenerate: 'Rebuild Colony' },
  signatureMove: { ...phys('disassemble', 'Disassemble', 'Biological', 25, 100), hits: [2, 5] as const, powerVsType: { type: 'Mechanical' as const, multiplier: 2 } },
  ability: 'thirtyThousand',
  eligibility: "A colony of carpenter ants that takes any machine apart into its simplest pieces.",
  dossier: {
    nickname: "Deconstructing Ants",
    authors: "Agent Circeus",
    images: [],
  },
} satisfies ScpDefinition
