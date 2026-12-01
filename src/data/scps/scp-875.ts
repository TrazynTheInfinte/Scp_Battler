import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-875',
  name: 'SCP-875',
  objectClass: 'Safe',
  wave: 25,
  types: ['Mechanical', 'Temporal'],
  stats: { template: 'wall' },
  moves: ['corrosive-swarm', 'lay-snare', 'roll-out', 'bone-saw'],
  moveNames: { 'lay-snare': 'Shifting Maze', 'roll-out': 'Grinding Walls', 'bone-saw': 'Mandibles' },
  signatureMove: phys('corrosive-swarm', 'Corrosive Swarm', 'Temporal', 80, 100, [foe({ def: -1 }, 30)]),
  ability: 'ancientAlloy',
  eligibility: "An ancient buried pyramid of shifting mazes, home to corrosive insect war machines.",
  dossier: {
    nickname: "War Criminals",
    authors: "Tanhony",
    images: [],
  },
} satisfies ScpDefinition
