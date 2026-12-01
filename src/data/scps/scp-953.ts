import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-953',
  name: 'SCP-953',
  objectClass: 'Keter',
  wave: 27,
  types: ['Thaumic', 'Reality'],
  stats: { template: 'mixedAttacker' },
  moves: ['fox-fire', 'ambush', 'refine', 'contagious-joy'],
  moveNames: { ambush: 'Fox Bite', refine: 'Shapeshift', 'contagious-joy': 'Charm' },
  signatureMove: spec('fox-fire', 'Fox Fire', 'Thaumic', 85, 100, [inflict('Burning', 30)]),
  ability: 'nineTails',
  eligibility: "A nine-tailed fox spirit that takes any shape to lure in its prey.",
  dossier: {
    nickname: "Polymorphic Humanoid",
    authors: "DrClef",
    images: [],
  },
} satisfies ScpDefinition
