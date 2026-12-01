import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-939',
  name: 'SCP-939',
  objectClass: 'Keter',
  wave: 26,
  types: ['Biological', 'Memetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['many-voices', 'crushing-jaws', 'ambush', 'crimson-residue'],
  moveNames: { 'crushing-jaws': 'Lunge', ambush: 'Lure', 'crimson-residue': 'Claw' },
  signatureMove: phys('many-voices', 'Many Voices', 'Memetic', 85, 100, [inflict('Amnesiac', 30)]),
  ability: 'amnesticBreath',
  eligibility: "Blind pack predators that mimic human voices to lure their prey into the dark.",
  dossier: {
    nickname: "With Many Voices",
    authors: "Adam Smascher, EchoFourDelta",
    images: [],
  },
} satisfies ScpDefinition
