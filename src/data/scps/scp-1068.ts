import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1068',
  name: 'SCP-1068',
  objectClass: 'Safe',
  wave: 29,
  types: ['Mechanical', 'Reality'],
  stats: { template: 'fastSpecial' },
  moves: ['atom-buster', 'overcharge', 'blinding-light', 'refine'],
  moveNames: { overcharge: 'Countdown', 'blinding-light': 'Flash', refine: 'Mushroom Cloud' },
  signatureMove: spec('atom-buster', 'Atom Buster', 'Mechanical', 90, 90, [inflict('Irradiated', 20)]),
  ability: 'confettiFallout',
  eligibility: "Wondertainment toy rockets that set off a real (and supposedly harmless) nuclear blast.",
  dossier: {
    nickname: "Harmless Nuke",
    authors: "Boulder Smolder",
    images: [],
  },
} satisfies ScpDefinition
