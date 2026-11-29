import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-531',
  name: 'SCP-531',
  objectClass: 'Safe',
  wave: 18,
  types: ['Mechanical', 'Thaumic'],
  stats: { template: 'wall' },
  moves: ['paired-strike', 'smite', 'roll-out', 'lay-snare'],
  moveNames: { smite: 'Tiger-Eye Glare', 'roll-out': 'Brass Charge', 'lay-snare': 'Watchful Pair' },
  signatureMove: phys('paired-strike', 'Paired Strike', 'Mechanical', 80, 100),
  ability: 'solidBrass',
  eligibility: "Paired brass cat statues that come alive to stop anyone who threatens what they guard.",
  dossier: {
    nickname: "Paired Brass Guard Cats",
    authors: "BeeDee",
    images: [],
  },
} satisfies ScpDefinition
