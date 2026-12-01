import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-822',
  name: 'SCP-822',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'wall' },
  moves: ['gas-burst', 'lay-snare', 'tickle', 'crimson-residue'],
  moveNames: { 'lay-snare': 'Plant a Mine', tickle: 'Spines', 'crimson-residue': 'Needle Spray' },
  signatureMove: phys('gas-burst', 'Gas Burst', 'Biological', 90, 90),
  ability: 'spinedSkin',
  eligibility: "Peyote-like cacti that grow hard shells full of volatile gas and explode when stepped on.",
  dossier: {
    nickname: "Landmine Cacti",
    authors: "Aelanna",
    images: [],
  },
} satisfies ScpDefinition
