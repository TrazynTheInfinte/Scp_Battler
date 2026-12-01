import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1045',
  name: 'SCP-1045',
  objectClass: 'Safe',
  wave: 29,
  types: ['Thaumic', 'Antimemetic'],
  stats: { template: 'support' },
  moves: ['lantern-shadow', 'obscure', 'divine-calm', 'negative-space'],
  moveNames: { obscure: 'Flicker', 'divine-calm': 'Rekindle', 'negative-space': 'Long Shadow' },
  signatureMove: spec('lantern-shadow', 'Lantern Shadow', 'Thaumic', 75, 100, [inflict('Burning', 20)]),
  ability: 'waxHeart',
  eligibility: "A paper lantern whose candle casts the shadow of a tiny figure that acts out the fate of whoever lit it.",
  dossier: {
    nickname: "Candle of Life",
    authors: "Drewbear",
    images: [],
  },
} satisfies ScpDefinition
