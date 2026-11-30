import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-607',
  name: 'SCP-607',
  objectClass: 'Euclid',
  wave: 19,
  types: ['Temporal', 'Antimemetic'],
  stats: { template: 'fastPhysical' },
  moves: ['ninth-death', 'blink', 'quick-strike', 'flank'],
  moveNames: { blink: 'Slip Away', 'quick-strike': 'Pounce', flank: 'Circle Back' },
  signatureMove: phys('ninth-death', 'Ninth Death', 'Temporal', 80, 100),
  ability: 'dorianCurse',
  eligibility: "A grey cat that keeps coming back from the dead, and whoever harms him dies.",
  dossier: {
    nickname: "Dorian the Grey Cat",
    authors: "tunedtoadeadchannel, Zaeyde",
    images: [],
  },
} satisfies ScpDefinition
