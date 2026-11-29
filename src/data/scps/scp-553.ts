import { spec } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-553',
  name: 'SCP-553',
  objectClass: 'Safe',
  wave: 18,
  types: ['Reality', 'Mechanical'],
  stats: { template: 'fastSpecial' },
  moves: ['crystal-swarm', 'data-surge', 'blinding-light', 'refine'],
  moveNames: { 'data-surge': 'Piezo Spark', 'blinding-light': 'Prism Glare', refine: 'Facet' },
  signatureMove: { ...spec('crystal-swarm', 'Crystal Swarm', 'Reality', 25, 100), hits: [2, 5] as const },
  ability: 'sharpWings',
  eligibility: "A swarm of crystal butterflies whose razor wings cut anything that disturbs them.",
  dossier: {
    nickname: "Crystalline Butterflies",
    authors: "Paktu, Drewbear",
    images: [],
  },
} satisfies ScpDefinition
