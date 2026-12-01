import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1019',
  name: 'SCP-1019',
  objectClass: 'Euclid',
  wave: 28,
  types: ['Reality', 'Mechanical'],
  stats: { template: 'fastSpecial' },
  moves: ['toxic-cloud', 'acidic-bile', 'gear-grind', 'obscure'],
  moveNames: { 'acidic-bile': 'Sludge', 'gear-grind': 'Hazard Plant', obscure: 'Smog' },
  signatureMove: spec('toxic-cloud', 'Toxic Cloud', 'Reality', 80, 100, [inflict('Irradiated', 30)]),
  ability: 'toxicWaste',
  eligibility: "Mr. Toxic, a Wondertainment toy loose in a collapsed copy of a Foundation site, poisoning everything.",
  dossier: {
    nickname: "Mr. Toxic",
    authors: "Rex Atlas",
    images: [],
  },
} satisfies ScpDefinition
