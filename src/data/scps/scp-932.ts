import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-932',
  name: 'SCP-932',
  objectClass: 'Euclid',
  wave: 26,
  types: ['Antimemetic', 'Kinetic'],
  stats: { template: 'fastPhysical' },
  moves: ['pin-down', 'blink', 'ambush', 'crimson-residue'],
  moveNames: { blink: 'Unseen Step', ambush: 'Follow Home', 'crimson-residue': 'Feed' },
  signatureMove: phys('pin-down', 'Pin Down', 'Antimemetic', 80, 100, [foe({ spe: -1 }, 30)]),
  ability: 'silentHunter',
  eligibility: "Invisible pale creatures that follow people home in groups and pin them down at night.",
  dossier: {
    nickname: "Night Feeder",
    authors: "minmin",
    images: [],
  },
} satisfies ScpDefinition
