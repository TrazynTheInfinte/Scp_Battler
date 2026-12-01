import { heal, phys, self, spec, status } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'gift-mekhane',
  name: 'SCP-ADM-6',
  objectClass: 'Apollyon',
  wave: 21,
  gift: 'admin',
  types: ['Mechanical', 'Thaumic'],
  stats: { template: 'mixedAttacker', tweaks: { def: 10, spd: 10, spe: -20 } },
  moves: ['gears-of-the-broken-god', 'brass-judgment', 'flesh-is-weak', 'rebuild'],
  ownMoves: [
    phys('gears-of-the-broken-god', 'Gears of the Broken God', 'Mechanical', 90, null),
    spec('brass-judgment', 'Brass Judgment', 'Thaumic', 85, 100),
    { ...spec('flesh-is-weak', 'Flesh Is Weak', 'Mechanical', 75, 100), powerVsType: { type: 'Biological', multiplier: 2 } },
    status('rebuild', 'Rebuild', 'Mechanical', null, [heal(25), self({ def: 1 })]),
  ],
  ability: 'reassembly',
  eligibility:
    'An admin gift. The clockwork god of the Church of the Broken God, shattered long ago and still gathering its pieces. The flesh is weak.',
  dossier: {
    nickname: 'Mekhane, the Broken God',
    authors: 'SCP Battler original',
    images: [],
  },
} satisfies ScpDefinition
