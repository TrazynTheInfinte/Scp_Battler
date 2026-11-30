import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-640',
  name: 'SCP-640',
  objectClass: 'Euclid',
  wave: 20,
  types: ['Reality', 'Mechanical'],
  stats: { template: 'fastSpecial' },
  moves: ['lucent-beam', 'blinding-light', 'data-surge', 'refine'],
  moveNames: { 'blinding-light': 'Dazzle', 'data-surge': 'EM Pulse', refine: 'Focus Light' },
  signatureMove: spec('lucent-beam', 'Lucent Beam', 'Reality', 80, 100, [inflict('Irradiated', 30)]),
  ability: 'intangibleLight',
  eligibility: "Predatory spots of living light that feed on people with radiation.",
  dossier: {
    nickname: "Lucent Beams",
    authors: "logansorenssen",
    images: [],
  },
} satisfies ScpDefinition
