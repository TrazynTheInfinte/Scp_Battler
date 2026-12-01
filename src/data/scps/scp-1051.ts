import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1051',
  name: 'SCP-1051',
  objectClass: 'Euclid',
  wave: 29,
  types: ['Reality', 'Mechanical'],
  stats: { template: 'slowSpecial' },
  moves: ['egg-launch', 'lay-snare', 'overcharge', 'gear-grind'],
  moveNames: { 'lay-snare': 'Hangar Lure', overcharge: 'Shell Beam', 'gear-grind': 'Hangar Mimicry' },
  signatureMove: spec('egg-launch', 'Egg Launch', 'Reality', 85, 100, [inflict('Irradiated', 20)]),
  ability: 'mimicShell',
  eligibility: "A huge alien ambush predator disguised as an aircraft hangar that lures people inside.",
  dossier: {
    nickname: "Nevadan Extraterrestrial",
    authors: "Salman Corbette",
    images: [],
  },
} satisfies ScpDefinition
