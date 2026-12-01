import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-995',
  name: 'SCP-995',
  objectClass: 'Euclid',
  wave: 28,
  types: ['Biological', 'Antimemetic'],
  stats: { template: 'fastPhysical' },
  moves: ['under-the-couch', 'ambush', 'blink', 'tickle'],
  moveNames: { ambush: 'Lunge Out', blink: 'Hide', tickle: 'Grab an Ankle' },
  signatureMove: phys('under-the-couch', 'Under the Couch', 'Biological', 80, 100, [inflict('Bleeding', 30)]),
  ability: 'darkCorner',
  eligibility: "A fungus-animal that grows in the dark under furniture and grabs whatever comes close.",
  dossier: {
    nickname: "Under The Couch",
    authors: "Tadeusz",
    images: [],
  },
} satisfies ScpDefinition
