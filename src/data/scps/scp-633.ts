import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-633',
  name: 'SCP-633',
  objectClass: 'Keter',
  wave: 20,
  types: ['Mechanical', 'Antimemetic'],
  stats: { template: 'specialBruiser' },
  moves: ['haunted-code', 'data-surge', 'memory-hole', 'corrupt-file'],
  moveNames: { 'data-surge': 'Infect', 'memory-hole': 'Wipe Drive', 'corrupt-file': 'Possess' },
  signatureMove: spec('haunted-code', 'Haunted Code', 'Mechanical', 85, 100, [foe({ spd: -1 }, 30)]),
  ability: 'hardReset',
  eligibility: "A supernatural computer virus that possesses every machine it touches.",
  dossier: {
    nickname: "Ghost in the Machine",
    authors: "Syka Bee, Anonymous",
    images: [],
  },
} satisfies ScpDefinition
