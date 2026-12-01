import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-912',
  name: 'SCP-912',
  objectClass: 'Safe',
  wave: 25,
  types: ['Mechanical', 'Antimemetic'],
  stats: { template: 'armoredStriker' },
  moves: ['breach-and-clear', 'quick-strike', 'roll-out', 'blinding-light'],
  moveNames: { 'quick-strike': 'Baton Strike', 'roll-out': 'Shield Charge', 'blinding-light': 'Stun Grenade' },
  signatureMove: phys('breach-and-clear', 'Breach and Clear', 'Mechanical', 85, 100),
  ability: 'riotPlating',
  eligibility: "A set of SWAT gear that moves and fights on its own, with nobody inside.",
  dossier: {
    nickname: "Autonomous SWAT Armor",
    authors: "Ancisace",
    images: [],
  },
} satisfies ScpDefinition
