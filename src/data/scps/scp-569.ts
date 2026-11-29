import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-569',
  name: 'SCP-569',
  objectClass: 'Euclid',
  wave: 18,
  types: ['Memetic', 'Kinetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['head-drop', 'flurry', 'ram', 'ambush'],
  moveNames: { flurry: 'Swarm of Heads', ram: 'Plummet', ambush: 'From Above' },
  signatureMove: phys('head-drop', 'Head Drop', 'Memetic', 85, 100),
  ability: 'marbleSwarm',
  eligibility: "A swarm of floating marble heads that drop onto people from above.",
  dossier: {
    nickname: "Heads",
    authors: "Dexanote",
    images: [],
  },
} satisfies ScpDefinition
