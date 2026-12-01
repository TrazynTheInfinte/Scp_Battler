import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-968',
  name: 'SCP-968',
  objectClass: 'Keter',
  wave: 27,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['tar-grip', 'leech', 'tickle', 'rend'],
  moveNames: { leech: 'Absorb', tickle: 'Ooze', rend: 'Tear Apart' },
  signatureMove: phys('tar-grip', 'Tar Grip', 'Biological', 85, 100, [foe({ spe: -1 }, 50)]),
  ability: 'adhesive',
  eligibility: "A black, tar-like colony of protozoa that grabs and pulls its prey apart.",
  dossier: {
    nickname: "Tar Baby",
    authors: "FritzWillie",
    images: [],
  },
} satisfies ScpDefinition
