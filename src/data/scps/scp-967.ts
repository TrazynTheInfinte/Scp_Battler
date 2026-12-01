import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-967',
  name: 'SCP-967',
  objectClass: 'Euclid',
  wave: 27,
  types: ['Mechanical', 'Temporal'],
  stats: { template: 'wall' },
  moves: ['scrap-avalanche', 'lay-snare', 'roll-out', 'unmake'],
  moveNames: { 'lay-snare': 'Lost Paths', 'roll-out': 'Junk Golem', unmake: 'Fold Space' },
  signatureMove: phys('scrap-avalanche', 'Scrap Avalanche', 'Mechanical', 80, 100, [foe({ spe: -1 }, 30)]),
  ability: 'scrapArmor',
  eligibility: "A scrapyard far bigger inside than out, where living junk creatures hunt the lost.",
  dossier: {
    nickname: "Infinite Scrapyard",
    authors: "Tom Serveaux, Voct",
    images: [],
  },
} satisfies ScpDefinition
