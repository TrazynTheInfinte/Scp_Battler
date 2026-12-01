import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1006',
  name: 'SCP-1006',
  objectClass: 'Safe',
  wave: 28,
  types: ['Memetic', 'Thaumic'],
  stats: { template: 'support' },
  moves: ['propaganda-web', 'lay-snare', 'corrupt-file', 'tickle'],
  moveNames: { 'lay-snare': 'Collective Web', 'corrupt-file': 'Manifesto', tickle: 'Worker Bite' },
  signatureMove: spec('propaganda-web', 'Propaganda Web', 'Memetic', 75, 100, [foe({ spa: -1 }, 30)]),
  ability: 'solidarity',
  eligibility: "A colony of sapient spiders running a tiny collective and spinning propaganda into their webs.",
  dossier: {
    nickname: "Spider Proletariat",
    authors: "TexasBigfoot",
    images: [],
  },
} satisfies ScpDefinition
