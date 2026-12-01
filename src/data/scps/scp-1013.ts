import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1013',
  name: 'SCP-1013',
  objectClass: 'Keter',
  wave: 28,
  types: ['Thaumic', 'Biological'],
  stats: { template: 'physicalBruiser' },
  moves: ['stone-gaze', 'tickle', 'bone-saw', 'quick-strike'],
  moveNames: { tickle: 'Tail Trip', 'bone-saw': 'Beak', 'quick-strike': 'Dart' },
  signatureMove: phys('stone-gaze', 'Stone Gaze', 'Thaumic', 85, 100, [inflict('Stunned', 20)]),
  ability: 'flaredFrill',
  eligibility: "A small reptile with a bird’s head whose gaze turns living things to stone.",
  dossier: {
    nickname: "Cockatrice",
    authors: "Dr Gears",
    images: [],
  },
} satisfies ScpDefinition
