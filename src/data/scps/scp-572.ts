import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-572',
  name: 'SCP-572',
  objectClass: 'Euclid',
  wave: 19,
  types: ['Kinetic', 'Memetic'],
  stats: { template: 'fastPhysical' },
  moves: ['invincible-cut', 'quick-strike', 'rend', 'flank'],
  moveNames: { 'quick-strike': 'Quick Draw', rend: 'Wild Slash', flank: 'Reckless Charge' },
  signatureMove: phys('invincible-cut', 'Invincible Cut', 'Memetic', 85, 100),
  ability: 'falseConfidence',
  eligibility: "A cheap katana that convinces whoever holds it that nothing can hurt them.",
  dossier: {
    nickname: "Katana of Apparent Invincibility",
    authors: "DrClef",
    images: [],
  },
} satisfies ScpDefinition
