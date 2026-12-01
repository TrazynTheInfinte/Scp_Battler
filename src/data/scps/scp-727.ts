import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-727',
  name: 'SCP-727',
  objectClass: 'Safe',
  wave: 22,
  types: ['Mechanical', 'Thaumic'],
  stats: { template: 'wall' },
  moves: ['forge-chains', 'lay-snare', 'bone-saw', 'roll-out'],
  moveNames: { 'lay-snare': 'Chain Snare', 'bone-saw': 'Bone Breaker', 'roll-out': 'Swinging Hammer' },
  signatureMove: phys('forge-chains', 'Forge Chains', 'Thaumic', 75, 100, [foe({ spe: -1 }, 50)]),
  ability: 'bindingChains',
  eligibility: "An ancient Greek smithy whose endless chains seize anyone who enters and break their bones.",
  dossier: {
    nickname: "Hephaestus's Forge",
    authors: "Shebleha",
    images: [],
  },
} satisfies ScpDefinition
