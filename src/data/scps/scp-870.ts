import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-870',
  name: 'SCP-870',
  objectClass: 'Keter',
  wave: 25,
  types: ['Antimemetic', 'Kinetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['unseen-maw', 'blink', 'bone-saw', 'ambush'],
  moveNames: { blink: 'Maybe There', 'bone-saw': 'Rend', ambush: 'Maybe Not' },
  signatureMove: phys('unseen-maw', 'Unseen Maw', 'Antimemetic', 85, 100),
  ability: 'hardToPerceive',
  eligibility: "Predators that only a few people can perceive, easily dismissed as hallucinations until they feed.",
  dossier: {
    nickname: "The Maybe There Monsters",
    authors: "Tanhony",
    images: [],
  },
} satisfies ScpDefinition
