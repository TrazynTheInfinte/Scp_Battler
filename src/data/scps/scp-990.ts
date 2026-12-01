import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-990',
  name: 'SCP-990',
  objectClass: 'Keter',
  wave: 28,
  types: ['Temporal', 'Memetic'],
  stats: { template: 'specialBruiser' },
  moves: ['prophetic-dream', 'turn-back-time', 'sedative', 'corrupt-file'],
  moveNames: { 'turn-back-time': 'Warning', sedative: 'Lull to Sleep', 'corrupt-file': 'Cryptic Advice' },
  signatureMove: spec('prophetic-dream', 'Prophetic Dream', 'Temporal', 85, 100, [foe({ spd: -1 }, 30)]),
  ability: 'onlyADream',
  eligibility: "A man in a Cold War suit who appears in dreams to warn of disasters still to come.",
  dossier: {
    nickname: "Dream Man",
    authors: "Dave Rapp",
    images: [],
  },
} satisfies ScpDefinition
