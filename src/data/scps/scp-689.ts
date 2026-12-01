import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-689',
  name: 'SCP-689',
  objectClass: 'Keter',
  wave: 21,
  types: ['Antimemetic', 'Thaumic'],
  stats: { template: 'fastPhysical' },
  moves: ['in-the-dark', 'blink', 'bone-saw', 'obscure'],
  moveNames: { blink: 'Vanish', 'bone-saw': 'Skeletal Grip', obscure: 'Lights Out' },
  signatureMove: phys('in-the-dark', 'In the Dark', 'Antimemetic', 85, 100),
  ability: 'unobserved',
  eligibility: "A soapstone statue that, the moment nobody watches it, kills someone who has seen it.",
  dossier: {
    nickname: "Haunter in the Dark",
    authors: "Unknown Author",
    images: [],
  },
} satisfies ScpDefinition
