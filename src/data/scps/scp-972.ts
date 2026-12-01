import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-972',
  name: 'SCP-972',
  objectClass: 'Euclid',
  wave: 27,
  types: ['Biological', 'Reality'],
  stats: { template: 'support' },
  moves: ['viral-shed', 'regenerate', 'sedative', 'unmake'],
  moveNames: { regenerate: 'Recover', sedative: 'Fever', unmake: 'Mutate' },
  signatureMove: phys('viral-shed', 'Viral Shed', 'Biological', 80, 100, [inflict('Irradiated', 20)]),
  ability: 'adaptiveImmunity',
  eligibility: "A man whose symbiotic virus rewrites his body to resist anything that harms him.",
  dossier: {
    nickname: "Immunity",
    authors: "Exun Yannah, weizhong",
    images: [],
  },
} satisfies ScpDefinition
