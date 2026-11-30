import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-610',
  name: 'SCP-610',
  objectClass: 'Keter',
  wave: 20,
  types: ['Biological', 'Memetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['spreading-flesh', 'crimson-residue', 'relentless-pursuit', 'lay-snare'],
  moveNames: { 'crimson-residue': 'Flesh Tendrils', 'relentless-pursuit': 'Overgrowth', 'lay-snare': 'Fleshy Ground' },
  signatureMove: phys('spreading-flesh', 'Spreading Flesh', 'Biological', 85, 100, [inflict('Bleeding', 30)]),
  ability: 'consumingHate',
  eligibility: "A hateful mass of flesh that spreads over the land and absorbs everyone it reaches.",
  dossier: {
    nickname: "The Flesh that Hates",
    authors: "NekoChris",
    images: [],
  },
} satisfies ScpDefinition
