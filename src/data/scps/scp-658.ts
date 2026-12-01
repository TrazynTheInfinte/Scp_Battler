import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-658',
  name: 'SCP-658',
  objectClass: 'Euclid',
  wave: 21,
  types: ['Mechanical', 'Biological'],
  stats: { template: 'fastPhysical' },
  moves: ['implant', 'quick-strike', 'gear-grind', 'flank'],
  moveNames: { 'quick-strike': 'Skitter', 'gear-grind': 'Hijack', flank: 'Wall Crawl' },
  signatureMove: phys('implant', 'Implant', 'Mechanical', 80, 100, [inflict('Irradiated', 30)]),
  ability: 'machineBrood',
  eligibility: "Spider-legged robots with no power source that impregnate any machine they touch.",
  dossier: {
    nickname: "\"Botflies\"",
    authors: "judgedeadd",
    images: [],
  },
} satisfies ScpDefinition
