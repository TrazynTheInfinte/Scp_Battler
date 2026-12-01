import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-820',
  name: 'SCP-820',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Memetic', 'Biological'],
  stats: { template: 'fastSpecial' },
  moves: ['painted-swarm', 'dissonant-chord', 'corrupt-file', 'acidic-bile'],
  moveNames: { 'dissonant-chord': 'Buzz', 'corrupt-file': 'Hypnotic Colours', 'acidic-bile': 'Crop Blight' },
  signatureMove: spec('painted-swarm', 'Painted Swarm', 'Memetic', 80, 100, [foe({ spe: -1 }, 30)]),
  ability: 'dazzlingWings',
  eligibility: "A swarm of painted locusts whose colours put onlookers in a fatal trance.",
  dossier: {
    nickname: "Las Langostas Pintadas",
    authors: "tunedtoadeadchannel",
    images: [],
  },
} satisfies ScpDefinition
