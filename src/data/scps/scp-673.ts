import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-673',
  name: 'SCP-673',
  objectClass: 'Keter',
  wave: 21,
  types: ['Biological', 'Reality'],
  stats: { template: 'physicalBruiser' },
  moves: ['organ-mass', 'crimson-residue', 'acidic-bile', 'unmake'],
  moveNames: { 'crimson-residue': 'Grasping Veins', 'acidic-bile': 'Digest', unmake: 'Absorb' },
  signatureMove: phys('organ-mass', 'Organ Mass', 'Biological', 85, 100, [inflict('Bleeding', 30)]),
  ability: 'tissueGraft',
  eligibility: "A random mass of oversized organs that absorbs anyone it touches into itself.",
  dossier: {
    nickname: "Tissues",
    authors: "Dr Gears",
    images: [],
  },
} satisfies ScpDefinition
