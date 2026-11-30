import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-631',
  name: 'SCP-631',
  objectClass: 'Keter',
  wave: 20,
  types: ['Antimemetic', 'Biological'],
  stats: { template: 'fastPhysical' },
  moves: ['night-sting', 'ambush', 'flank', 'rend'],
  moveNames: { ambush: 'From the Dark', flank: 'Wing Swoop', rend: 'Claw' },
  signatureMove: phys('night-sting', 'Night Sting', 'Antimemetic', 80, 100, [inflict('Bleeding', 30)]),
  ability: 'nightHunter',
  eligibility: "Bat-winged crustacean predators that hunt in the dark and flee from light.",
  dossier: {
    nickname: "Nyctophobic Nocturnal Predator",
    authors: "Anborough",
    images: [],
  },
} satisfies ScpDefinition
