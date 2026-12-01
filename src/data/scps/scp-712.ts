import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-712',
  name: 'SCP-712',
  objectClass: 'Safe',
  wave: 22,
  types: ['Reality', 'Memetic'],
  stats: { template: 'fastSpecial' },
  moves: ['impossible-hue', 'refine', 'blinding-light', 'corrupt-file'],
  moveNames: { refine: 'Prism Break', 'blinding-light': 'Wrong Colour', 'corrupt-file': 'Fifth Shade' },
  signatureMove: spec('impossible-hue', 'Impossible Hue', 'Reality', 80, 100, [inflict('Amnesiac', 30)]),
  ability: 'wrongColour',
  eligibility: "Colours of light outside the spectrum that warp the minds and the space of whoever sees them.",
  dossier: {
    nickname: "The Impossible Colors",
    authors: "GWBBQ, Aftokrator",
    images: [],
  },
} satisfies ScpDefinition
