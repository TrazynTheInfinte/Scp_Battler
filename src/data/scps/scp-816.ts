import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-816',
  name: 'SCP-816',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Mechanical', 'Temporal'],
  stats: { template: 'mixedAttacker' },
  moves: ['natural-selection', 'turn-back-time', 'roll-out', 'gear-grind'],
  moveNames: { 'turn-back-time': 'Generations', 'roll-out': 'Wind-Up', 'gear-grind': 'Adapted Gears' },
  signatureMove: phys('natural-selection', 'Natural Selection', 'Mechanical', 80, 100, [{ kind: 'stages' as const, who: 'user' as const, changes: { atk: 1 }, chance: 20 }]),
  ability: 'evolvingParts',
  eligibility: "Clockwork automata that build offspring and evolve new species in a Swiss basement.",
  dossier: {
    nickname: "Darwin's Erector Set",
    authors: "DStecks",
    images: [],
  },
} satisfies ScpDefinition
