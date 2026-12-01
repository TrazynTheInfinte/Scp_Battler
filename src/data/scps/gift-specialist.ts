import { heal, inflict, phys, status } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'gift-specialist',
  name: 'SCP-ADM-4',
  objectClass: 'Safe',
  wave: 21,
  gift: 'admin',
  types: ['Mundane'],
  stats: { template: 'physicalBruiser' },
  moves: ['containment-procedures', 'suppressive-fire', 'site-lockdown', 'field-kit'],
  ownMoves: [
    phys('containment-procedures', 'Containment Procedures', 'Mundane', 80, 100, [inflict('Contained', 20)]),
    { ...phys('suppressive-fire', 'Suppressive Fire', 'Mundane', 40, 100), hits: [2, 3] as const },
    status('site-lockdown', 'Lockdown', 'Mundane', 85, [inflict('Contained'), { kind: 'trap' }]),
    status('field-kit', 'Field Kit', 'Mundane', null, [heal(50)]),
  ],
  ability: 'knowYourEnemy',
  eligibility:
    'An admin gift. Just a human with a clipboard, a sidearm and decades of procedure. The worse the anomaly, the better they are at it.',
  dossier: {
    nickname: 'The Containment Specialist',
    authors: 'SCP Battler original',
    images: [],
  },
} satisfies ScpDefinition
