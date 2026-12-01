import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-925',
  name: 'SCP-925',
  objectClass: 'Euclid',
  wave: 26,
  types: ['Memetic', 'Thaumic'],
  stats: { template: 'physicalBruiser' },
  moves: ['spore-embrace', 'tickle', 'contagious-joy', 'ambush'],
  moveNames: { tickle: 'Shuffle Closer', 'contagious-joy': 'Join Us', ambush: 'Sudden Lunge' },
  signatureMove: phys('spore-embrace', 'Spore Embrace', 'Memetic', 80, 100, [inflict('Amnesiac', 30)]),
  ability: 'feignedDaze',
  eligibility: "Slow, dazed-seeming men who close in on victims and convert them with fungal spores.",
  dossier: {
    nickname: "The Mushroom Cultist",
    authors: "Akashe",
    images: [],
  },
} satisfies ScpDefinition
