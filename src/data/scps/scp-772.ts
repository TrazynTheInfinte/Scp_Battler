import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-772',
  name: 'SCP-772',
  objectClass: 'Euclid',
  wave: 23,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'fastPhysical' },
  moves: ['ovipositor', 'quick-strike', 'bone-saw', 'sedative'],
  moveNames: { 'quick-strike': 'Dive', 'bone-saw': 'Surgical Incision', sedative: 'Paralytic' },
  signatureMove: phys('ovipositor', 'Ovipositor', 'Biological', 80, 100, [inflict('Stunned', 20)]),
  ability: 'paralysedPrey',
  eligibility: "Metre-long wasps that paralyse people and lay eggs inside them with surgical care.",
  dossier: {
    nickname: "Giant Parasitoid Wasps",
    authors: "Phelan Velvel",
    images: [],
  },
} satisfies ScpDefinition
