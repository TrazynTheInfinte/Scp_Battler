import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-845',
  name: 'SCP-845',
  objectClass: 'Euclid',
  wave: 25,
  types: ['Reality', 'Antimemetic'],
  stats: { template: 'fastPhysical' },
  moves: ['liquid-lunge', 'blink', 'ambush', 'crimson-residue'],
  moveNames: { blink: 'Pour Away', ambush: 'Startle', 'crimson-residue': 'Nip' },
  signatureMove: { ...phys('liquid-lunge', 'Liquid Lunge', 'Reality', 70, 100), priority: 1 },
  ability: 'slippery',
  eligibility: "Polecats that turn to liquid when startled or hunting, flowing through any gap.",
  dossier: {
    nickname: "Liquid Polecat",
    authors: "Smaugnolia",
    images: [],
  },
} satisfies ScpDefinition
