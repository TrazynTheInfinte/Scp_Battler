import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-550',
  name: 'SCP-550',
  objectClass: 'Euclid',
  wave: 18,
  types: ['Thaumic', 'Biological'],
  stats: { template: 'mixedAttacker' },
  moves: ['grave-rot', 'acidic-bile', 'ambush', 'decay'],
  moveNames: { 'acidic-bile': 'Corrosive Spit', ambush: 'From the Grave', decay: 'Rot' },
  signatureMove: spec('grave-rot', 'Grave Rot', 'Thaumic', 80, 100, [foe({ spd: -1 }, 30)]),
  ability: 'hollowBody',
  eligibility: "A hollow ghoul of wood shavings that corrodes and devours the dead.",
  dossier: {
    nickname: "The Ghûl",
    authors: "AliV, Accelerando",
    images: [],
  },
} satisfies ScpDefinition
