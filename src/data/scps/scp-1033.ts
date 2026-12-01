import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1033',
  name: 'SCP-1033',
  objectClass: 'Euclid',
  wave: 29,
  types: ['Temporal', 'Reality'],
  stats: { template: 'fastSpecial' },
  moves: ['thirty-three-seconds', 'turn-back-time', 'refine', 'blinding-light'],
  moveNames: { 'turn-back-time': 'Loop Again', refine: 'Static Burst', 'blinding-light': 'White Flash' },
  signatureMove: spec('thirty-three-seconds', 'Thirty-Three Seconds', 'Temporal', 80, 100, [inflict('Irradiated', 30)]),
  ability: 'loopedTime',
  eligibility: "A man who appears in a white flash, lives thirty-three seconds over and over, and irradiates everything nearby.",
  dossier: {
    nickname: "33 Second Man",
    authors: "noent",
    images: [],
  },
} satisfies ScpDefinition
