import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-994',
  name: 'SCP-994',
  objectClass: 'Euclid',
  wave: 28,
  types: ['Kinetic', 'Reality'],
  stats: { template: 'fastSpecial' },
  moves: ['silver-glare', 'acidic-bile', 'refine', 'blinding-light'],
  moveNames: { 'acidic-bile': 'Toxic Rain', refine: 'Glide', 'blinding-light': 'Reflective Fur' },
  signatureMove: spec('silver-glare', 'Silver Glare', 'Reality', 80, 100, [foe({ acc: -1 }, 30)]),
  ability: 'saucerGlide',
  eligibility: "Huge silver-furred flying saucer creatures that drift overhead and rain toxins below.",
  dossier: {
    nickname: "Some Silver Dishes",
    authors: "Djoric",
    images: [],
  },
} satisfies ScpDefinition
