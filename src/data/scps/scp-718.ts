import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-718',
  name: 'SCP-718',
  objectClass: 'Keter',
  wave: 22,
  types: ['Biological', 'Memetic'],
  stats: { template: 'slowSpecial' },
  moves: ['paranoid-stare', 'dissonant-chord', 'corrupt-file', 'sedative'],
  moveNames: { 'dissonant-chord': 'Stare Down', 'corrupt-file': 'Spreading Eye', sedative: 'Transfix' },
  signatureMove: spec('paranoid-stare', 'Paranoid Stare', 'Memetic', 85, 100, [foe({ spe: -1 }, 30)]),
  ability: 'sproutingEyes',
  eligibility: "A stalked eye whose stare breeds paranoia and makes new eyes grow on those it watches.",
  dossier: {
    nickname: "Eyeball",
    authors: "Dr Gears",
    images: [],
  },
} satisfies ScpDefinition
