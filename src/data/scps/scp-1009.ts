import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1009',
  name: 'SCP-1009',
  objectClass: 'Keter',
  wave: 28,
  types: ['Reality', 'Temporal'],
  stats: { template: 'support' },
  moves: ['quiet-growth', 'refine', 'decay', 'calming-ooze'],
  moveNames: { refine: 'Transmute', decay: 'Slow Spread', 'calming-ooze': 'Hush' },
  signatureMove: spec('quiet-growth', 'Quiet Growth', 'Reality', 80, 100, [inflict('Stunned', 20)]),
  ability: 'quietSpread',
  eligibility: "A beautiful, growing patch of land that converts everything around it, held back only by noise.",
  dossier: {
    nickname: "The Beautiful World",
    authors: "Sophia Light",
    images: [],
  },
} satisfies ScpDefinition
