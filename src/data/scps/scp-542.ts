import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-542',
  name: 'SCP-542',
  objectClass: 'Euclid',
  wave: 18,
  types: ['Mechanical', 'Biological'],
  stats: { template: 'armoredStriker' },
  moves: ['surgical-precision', 'bone-saw', 'quick-strike', 'rend'],
  moveNames: { 'bone-saw': 'Amputate', 'quick-strike': 'Scalpel', rend: 'Incision' },
  signatureMove: phys('surgical-precision', 'Surgical Precision', 'Mechanical', 80, 100, [inflict('Bleeding', 30)]),
  ability: 'selfImprovement',
  eligibility: "A surgeon who keeps himself alive by operating on himself, replacing his own parts.",
  dossier: {
    nickname: "Herr Chirurg",
    authors: "agatharights",
    images: [],
  },
} satisfies ScpDefinition
