import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-591',
  name: 'SCP-591',
  objectClass: 'Euclid',
  wave: 19,
  types: ['Mechanical', 'Reality'],
  stats: { template: 'mixedAttacker' },
  moves: ['game-over', 'data-surge', 'unmake', 'blink'],
  moveNames: { 'data-surge': 'Pixel Storm', unmake: 'Glitch', blink: 'Warp Zone' },
  signatureMove: spec('game-over', 'Game Over', 'Mechanical', 80, 100, [inflict('Stunned', 20)]),
  ability: 'pressStart',
  eligibility: "A bootleg games console that pulls its players into the game.",
  dossier: {
    nickname: "Dr. Wondertainment Pretendo",
    authors: "LurkD",
    images: [],
  },
} satisfies ScpDefinition
