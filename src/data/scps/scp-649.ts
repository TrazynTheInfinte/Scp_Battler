import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-649',
  name: 'SCP-649',
  objectClass: 'Safe',
  wave: 20,
  types: ['Thaumic', 'Temporal'],
  stats: { template: 'slowSpecial' },
  moves: ['strike-a-match', 'decay', 'smite', 'obscure'],
  moveNames: { decay: 'Frostbite', smite: 'Snow Squall', obscure: 'Whiteout' },
  signatureMove: { ...spec('strike-a-match', 'Strike a Match', 'Thaumic', 120, 100, [foe({ spe: -1 }, 30)]), charge: true },
  ability: 'snowfall',
  eligibility: "A matchbox whose matches each unleash a winter storm when struck.",
  dossier: {
    nickname: "Matchbox Full of Winter",
    authors: "AsmodeusDark, Anonymous, Sirslash47",
    images: [],
  },
} satisfies ScpDefinition
