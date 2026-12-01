import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-681',
  name: 'SCP-681',
  objectClass: 'Euclid',
  wave: 21,
  types: ['Reality', 'Temporal'],
  stats: { template: 'fastSpecial' },
  moves: ['suffocate', 'obscure', 'decay', 'demanifest'],
  moveNames: { obscure: 'Leak', decay: 'Thin Air', demanifest: 'Disperse' },
  signatureMove: spec('suffocate', 'Suffocate', 'Reality', 80, 100, [foe({ spe: -1 }, 30)]),
  ability: 'onlyGas',
  eligibility: "Canisters of helium that leak out on their own, seek people out and fill their lungs.",
  dossier: {
    nickname: "Hostile Helium",
    authors: "ClockworkMage",
    images: [],
  },
} satisfies ScpDefinition
