import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-775',
  name: 'SCP-775',
  objectClass: 'Keter',
  wave: 23,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'mixedAttacker' },
  moves: ['engorge', 'flurry', 'crimson-residue', 'acidic-bile'],
  moveNames: { flurry: 'Swarm', 'crimson-residue': 'Latch On', 'acidic-bile': 'Numbing Saliva' },
  signatureMove: { ...phys('engorge', 'Engorge', 'Biological', 75, 100), drain: 0.5 },
  ability: 'skittishLeap',
  eligibility: "Swarms of nickel-sized ticks that leap onto anything warm and drain it dry.",
  dossier: {
    nickname: "Hungry Ticks",
    authors: "Dr Gears",
    images: [],
  },
} satisfies ScpDefinition
