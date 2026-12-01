import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-811',
  name: 'SCP-811',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Biological', 'Antimemetic'],
  stats: { template: 'fastPhysical' },
  moves: ['from-the-reeds', 'ambush', 'blink', 'tickle'],
  moveNames: { ambush: 'Lunge', blink: 'Among the Reeds', tickle: 'Drag Under' },
  signatureMove: phys('from-the-reeds', 'From the Reeds', 'Biological', 80, 100, [inflict('Bleeding', 30)]),
  ability: 'reedCamouflage',
  eligibility: "A long-limbed predator hiding among swamp reeds, with abrasive skin and irritating sweat.",
  dossier: {
    nickname: "Swamp Woman",
    authors: "Pig_catapult",
    images: [],
  },
} satisfies ScpDefinition
