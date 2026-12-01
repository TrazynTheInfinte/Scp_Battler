import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1001',
  name: 'SCP-1001',
  objectClass: 'Euclid',
  wave: 28,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'wall' },
  moves: ['barbed-leaves', 'lay-snare', 'leech', 'tickle'],
  moveNames: { 'lay-snare': 'Sticky Resin', leech: 'Feed', tickle: 'Grasp' },
  signatureMove: phys('barbed-leaves', 'Barbed Leaves', 'Biological', 80, 100, [inflict('Bleeding', 30)]),
  ability: 'iSeeYou',
  eligibility: "A carnivorous desert plant whose barbed, sticky leaves seize and devour prey.",
  dossier: {
    nickname: "Ya-Te-Veo",
    authors: "The Raven, Photosynthetic",
    images: [],
  },
} satisfies ScpDefinition
