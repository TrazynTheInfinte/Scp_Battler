import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-966',
  name: 'SCP-966',
  objectClass: 'Euclid',
  wave: 27,
  types: ['Antimemetic', 'Temporal'],
  stats: { template: 'fastPhysical' },
  moves: ['sleepless-claw', 'flank', 'blink', 'crimson-residue'],
  moveNames: { flank: 'Wait for Collapse', blink: 'Infrared Only', 'crimson-residue': 'Feed' },
  signatureMove: phys('sleepless-claw', 'Sleepless Claw', 'Antimemetic', 80, 100, [inflict('Amnesiac', 30)]),
  ability: 'exhaustion',
  eligibility: "Predators invisible to the naked eye that keep their prey from sleeping until it collapses.",
  dossier: {
    nickname: "Sleep Killer",
    authors: "Enma Ai",
    images: [],
  },
} satisfies ScpDefinition
