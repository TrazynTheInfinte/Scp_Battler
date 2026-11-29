import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-549',
  name: 'SCP-549',
  objectClass: 'Euclid',
  wave: 18,
  types: ['Kinetic', 'Memetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['grizzly-maul', 'crushing-jaws', 'relentless-pursuit', 'quick-strike'],
  moveNames: { 'crushing-jaws': 'Bear Bite', 'relentless-pursuit': 'Tiny Rampage', 'quick-strike': 'Swipe' },
  signatureMove: phys('grizzly-maul', 'Grizzly Maul', 'Kinetic', 90, 100),
  ability: 'riledUp',
  eligibility: "A 17-centimetre grizzly bear toy with all the weight and strength of the real thing.",
  dossier: {
    nickname: "Ursa Minor",
    authors: "Skali Sharpnose",
    images: [],
  },
} satisfies ScpDefinition
