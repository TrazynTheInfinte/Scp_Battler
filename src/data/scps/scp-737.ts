import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-737',
  name: 'SCP-737',
  objectClass: 'Safe',
  wave: 22,
  types: ['Mechanical', 'Biological'],
  stats: { template: 'fastPhysical' },
  moves: ['absorb-obstacle', 'roll-out', 'quick-strike', 'crimson-residue'],
  moveNames: { 'roll-out': 'Full Speed Ahead', 'quick-strike': 'Chug Along', 'crimson-residue': 'Bite Through' },
  signatureMove: { ...phys('absorb-obstacle', 'Absorb Obstacle', 'Mechanical', 75, 100), drain: 0.5 },
  ability: 'newCarriage',
  eligibility: "A living wooden toy train that absorbs whatever blocks its path and grows new cars from it.",
  dossier: {
    nickname: "Hungry Train",
    authors: "Tanhony",
    images: [],
  },
} satisfies ScpDefinition
