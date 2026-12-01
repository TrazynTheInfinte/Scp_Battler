import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-927',
  name: 'SCP-927',
  objectClass: 'Euclid',
  wave: 26,
  types: ['Temporal', 'Biological'],
  stats: { template: 'wall' },
  moves: ['infested-walls', 'lay-snare', 'corrosive-touch', 'tickle'],
  moveNames: { 'lay-snare': 'Creaking Floor', 'corrosive-touch': 'Rot', tickle: 'Crawling Swarm' },
  signatureMove: phys('infested-walls', 'Infested Walls', 'Temporal', 75, 100, [inflict('Bleeding', 20)]),
  ability: 'infested',
  eligibility: "A frozen murder scene of a house whose microscopic insects re-enact it on anyone who stays.",
  dossier: {
    nickname: "Contagious House",
    authors: "Tanhony",
    images: [],
  },
} satisfies ScpDefinition
