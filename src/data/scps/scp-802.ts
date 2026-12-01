import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-802',
  name: 'SCP-802',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Mechanical', 'Memetic'],
  stats: { template: 'armoredStriker' },
  moves: ['march-of-steel', 'relentless-pursuit', 'contagious-joy', 'roll-out'],
  moveNames: { 'relentless-pursuit': 'Marching Tune', 'contagious-joy': 'Accordion Blast', 'roll-out': 'Advance' },
  signatureMove: phys('march-of-steel', 'March of Steel', 'Mechanical', 85, 100, [foe({ def: -1 }, 20)]),
  ability: 'oldArmor',
  eligibility: "A crewless, indestructible WWII tank that patrols its field and attacks anything that approaches.",
  dossier: {
    nickname: "Musical Tank",
    authors: "SpoonOfEvil",
    images: [],
  },
} satisfies ScpDefinition
