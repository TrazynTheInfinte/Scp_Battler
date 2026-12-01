import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-740',
  name: 'SCP-740',
  objectClass: 'Safe',
  wave: 23,
  types: ['Memetic', 'Temporal'],
  stats: { template: 'fastSpecial' },
  moves: ['oh-the-humanity', 'decay', 'dissonant-chord', 'blinding-light'],
  moveNames: { decay: 'Ash and Cinders', 'dissonant-chord': 'Screams', 'blinding-light': 'Flashbulb' },
  signatureMove: spec('oh-the-humanity', 'Oh, the Humanity', 'Temporal', 80, 100, [inflict('Burning', 30)]),
  ability: 'stillBurning',
  eligibility: "A Polaroid of the Hindenburg disaster that makes whoever holds it hear, see and feel the fire.",
  dossier: {
    nickname: "The Hindenburg Photograph",
    authors: "TL333s",
    images: [],
  },
} satisfies ScpDefinition
