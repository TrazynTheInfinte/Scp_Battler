import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-594',
  name: 'SCP-594',
  objectClass: 'Euclid',
  wave: 19,
  types: ['Mechanical', 'Thaumic'],
  stats: { template: 'fastSpecial' },
  moves: ['static-discharge', 'data-surge', 'smite', 'blinding-light'],
  moveNames: { 'data-surge': 'Fleece Spark', smite: 'Thunder Ram', 'blinding-light': 'Arc Flash' },
  signatureMove: spec('static-discharge', 'Static Discharge', 'Mechanical', 80, 100, [inflict('Stunned', 20)]),
  ability: 'staticCharge',
  eligibility: "A flock of feral sheep whose fleece builds up and discharges lethal electricity.",
  dossier: {
    nickname: "Electric Sheep",
    authors: "V the Happy Lurker",
    images: [],
  },
} satisfies ScpDefinition
