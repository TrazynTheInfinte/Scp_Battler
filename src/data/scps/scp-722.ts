import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-722',
  name: 'SCP-722',
  objectClass: 'Keter',
  wave: 22,
  types: ['Biological', 'Thaumic'],
  stats: { template: 'physicalBruiser' },
  moves: ['glacial-venom', 'crushing-jaws', 'ambush', 'bone-saw'],
  moveNames: { 'crushing-jaws': 'Serpent Jaws', ambush: 'Burst from the Ice', 'bone-saw': 'Fang Gash' },
  signatureMove: phys('glacial-venom', 'Glacial Venom', 'Biological', 90, 100, [inflict('Irradiated', 30)]),
  ability: 'worldSickness',
  eligibility: "A colossal serpent sleeping under a glacier whose presence spreads every sickness at once.",
  dossier: {
    nickname: "Jörmungandr",
    authors: "mirthless",
    images: [],
  },
} satisfies ScpDefinition
