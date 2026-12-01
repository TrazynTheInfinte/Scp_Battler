import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-726',
  name: 'SCP-726',
  objectClass: 'Euclid',
  wave: 22,
  types: ['Biological', 'Reality'],
  stats: { template: 'support' },
  moves: ['strip-to-bone', 'regenerate', 'leech', 'tickle'],
  moveNames: { regenerate: 'Reconstruct', leech: 'Feed', tickle: 'Crawl' },
  signatureMove: { ...phys('strip-to-bone', 'Strip to Bone', 'Biological', 25, 100), hits: [2, 5] as const },
  ability: 'eatTheDead',
  eligibility: "Maggots that eat dead tissue, then rebuild the whole body it came from at terrifying speed.",
  dossier: {
    nickname: "Reconstructive Maggots",
    authors: "bogleech",
    images: [],
  },
} satisfies ScpDefinition
