import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1000',
  name: 'SCP-1000',
  objectClass: 'Keter',
  wave: 28,
  types: ['Kinetic', 'Temporal'],
  stats: { template: 'physicalBruiser' },
  moves: ['forgotten-war', 'crushing-jaws', 'rend', 'ambush'],
  moveNames: { 'crushing-jaws': 'Pound', rend: 'Tear', ambush: 'Into the Trees' },
  signatureMove: phys('forgotten-war', 'Forgotten War', 'Temporal', 90, 100),
  ability: 'rageOfTheForest',
  eligibility: "Bigfoot: a hidden species of great apes that once ruled the world, and remembers.",
  dossier: {
    nickname: "Bigfoot",
    authors: "thedeadlymoose",
    images: [],
  },
} satisfies ScpDefinition
