import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-575',
  name: 'SCP-575',
  objectClass: 'Keter',
  wave: 19,
  types: ['Antimemetic', 'Reality'],
  stats: { template: 'fastPhysical' },
  moves: ['devouring-dark', 'ambush', 'obscure', 'rend'],
  moveNames: { ambush: 'From the Dark', obscure: 'Lights Out', rend: 'Rending Shadow' },
  signatureMove: phys('devouring-dark', 'Devouring Dark', 'Antimemetic', 85, 100),
  ability: 'shroudOfDark',
  eligibility: "A predatory darkness that comes when the lights go out and eats whatever it catches.",
  dossier: {
    nickname: "Predatory Darkness",
    authors: "Dr Gears",
    images: [],
  },
} satisfies ScpDefinition
