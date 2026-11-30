import { spec } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-609',
  name: 'SCP-609',
  objectClass: 'Keter',
  wave: 19,
  types: ['Reality', 'Thaumic'],
  stats: { template: 'slowSpecial' },
  moves: ['sink-the-concept', 'smite', 'refine', 'lay-snare'],
  moveNames: { smite: 'Bank Shot', refine: 'Chalk the Cue', 'lay-snare': 'Rack Them Up' },
  signatureMove: spec('sink-the-concept', 'Sink the Concept', 'Reality', 85, 100),
  ability: 'immaterial',
  eligibility: "Billiard balls made of concepts: pot one and whatever it stands for is gone.",
  dossier: {
    nickname: "Dr. Wondertainment's Ontological 6-Balls",
    authors: "Silberescher",
    images: [],
  },
} satisfies ScpDefinition
