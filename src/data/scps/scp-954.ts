import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-954',
  name: 'SCP-954',
  objectClass: 'Safe',
  wave: 27,
  types: ['Biological', 'Memetic'],
  stats: { template: 'support' },
  moves: ['frog-chorus', 'sedative', 'tickle', 'calming-ooze'],
  moveNames: { sedative: 'Croak', tickle: 'Tongue Flick', 'calming-ooze': 'Slime' },
  signatureMove: spec('frog-chorus', 'Frog Chorus', 'Memetic', 75, 100, [foe({ acc: -1 }, 30)]),
  ability: 'hallucinatoryCroak',
  eligibility: "Tiny frogs whose silent calls give everything nearby hallucinations, the better to hunt.",
  dossier: {
    nickname: "Vocalizing Frogs",
    authors: "DrMagnus",
    images: [],
  },
} satisfies ScpDefinition
