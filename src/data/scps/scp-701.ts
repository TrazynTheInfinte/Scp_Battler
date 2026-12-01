import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-701',
  name: 'SCP-701',
  objectClass: 'Euclid',
  wave: 22,
  types: ['Memetic', 'Thaumic'],
  stats: { template: 'fastSpecial' },
  moves: ['enter-the-king', 'dissonant-chord', 'blood-ink', 'sedative'],
  moveNames: { 'dissonant-chord': 'Soliloquy', 'blood-ink': 'Revenge Script', sedative: 'Entrancing Verse' },
  signatureMove: spec('enter-the-king', 'Enter the King', 'Thaumic', 85, 100, [foe({ spd: -1 }, 30)]),
  ability: 'openingNight',
  eligibility: "A cursed revenge tragedy whose performances summon a pale figure and drive cast and audience to riot.",
  dossier: {
    nickname: "The Hanged King's Tragedy",
    authors: "tinwatchman",
    images: [],
  },
} satisfies ScpDefinition
