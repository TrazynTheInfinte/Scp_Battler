import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1049',
  name: 'SCP-1049',
  objectClass: 'Safe',
  wave: 29,
  types: ['Thaumic', 'Kinetic'],
  stats: { template: 'fastPhysical' },
  moves: ['take-the-bones', 'quick-strike', 'blink', 'ambush'],
  moveNames: { 'quick-strike': 'Silent Swoop', blink: 'Vanish', ambush: 'Night Hunt' },
  signatureMove: phys('take-the-bones', 'Take the Bones', 'Thaumic', 85, 100, [foe({ def: -1 }, 30)]),
  ability: 'silentWings',
  eligibility: "A red-eyed owl that can remove the skeleton from a living person.",
  dossier: {
    nickname: "The Bonetaker Owl",
    authors: "TankCopter",
    images: [],
  },
} satisfies ScpDefinition
