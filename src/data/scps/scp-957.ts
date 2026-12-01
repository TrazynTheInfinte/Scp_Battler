import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-957',
  name: 'SCP-957',
  objectClass: 'Keter',
  wave: 27,
  types: ['Thaumic', 'Antimemetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['take-the-bait', 'ambush', 'blink', 'bone-saw'],
  moveNames: { ambush: 'Snap Shut', blink: 'Hollow', 'bone-saw': 'Gut' },
  signatureMove: phys('take-the-bait', 'Take the Bait', 'Antimemetic', 85, 100),
  ability: 'baited',
  eligibility: "A hollow humanoid that dangles bait to lure people into the house where it waits.",
  dossier: {
    nickname: "Baiting",
    authors: "marslifeform",
    images: [],
  },
} satisfies ScpDefinition
