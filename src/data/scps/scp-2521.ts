import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-2521',
  name: 'SCP-2521',
  objectClass: 'Keter',
  wave: 20,
  types: ['Thaumic', 'Antimemetic'],
  stats: { template: 'fastSpecial' },
  moves: ['snatch', 'memory-hole', 'blink', 'negative-space'],
  moveNames: { 'memory-hole': 'Erase the Words', blink: 'Between Panels', 'negative-space': 'Blank Page' },
  signatureMove: spec('snatch', 'Snatch', 'Thaumic', 80, 100, [inflict('Amnesiac', 30)]),
  ability: 'unwritten',
  hider: true,
  eligibility: "It takes anyone who describes it in words.",
  dossier: {
    nickname: "●●|●●●●●|●●|●",
    authors: "LurkD",
    images: [],
  },
} satisfies ScpDefinition
