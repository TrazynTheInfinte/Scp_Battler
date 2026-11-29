import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-532',
  name: 'SCP-532',
  objectClass: 'Keter',
  wave: 18,
  types: ['Biological', 'Temporal'],
  stats: { template: 'specialBruiser' },
  moves: ['deep-freeze', 'decay', 'acidic-bile', 'sedative'],
  moveNames: { decay: 'Frostbite', 'acidic-bile': 'Infection', sedative: 'Hypothermia' },
  signatureMove: spec('deep-freeze', 'Deep Freeze', 'Biological', 80, 100, [foe({ spe: -1 }, 30)]),
  ability: 'airborneSpread',
  eligibility: "An airborne bacterium that thrives in the cold and freezes its hosts from the inside.",
  dossier: {
    nickname: "Frost Bug",
    authors: "Salman Corbette",
    images: [],
  },
} satisfies ScpDefinition
