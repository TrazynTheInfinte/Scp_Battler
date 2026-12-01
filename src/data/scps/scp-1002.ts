import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1002',
  name: 'SCP-1002',
  objectClass: 'Euclid',
  wave: 28,
  types: ['Antimemetic', 'Temporal'],
  stats: { template: 'fastPhysical' },
  moves: ['shadow-arrest', 'blink', 'flank', 'ambush'],
  moveNames: { blink: 'Shadow Step', flank: 'Old Patrol', ambush: 'Long Arm of the Law' },
  signatureMove: phys('shadow-arrest', 'Shadow Arrest', 'Antimemetic', 75, 100, [inflict('Contained', 30)]),
  ability: 'enforcers',
  eligibility: "Shadows of lawmen from many eras, cast by ordinary objects, that punish anyone they catch.",
  dossier: {
    nickname: "Demisers",
    authors: "Tanhony",
    images: [],
  },
} satisfies ScpDefinition
