import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-803',
  name: 'SCP-803',
  objectClass: 'Euclid',
  wave: 24,
  types: ['Mechanical', 'Antimemetic'],
  stats: { template: 'fastPhysical' },
  moves: ['surgical-canopy', 'bone-saw', 'sedative', 'quick-strike'],
  moveNames: { 'bone-saw': 'Scalpel', sedative: 'Syringe', 'quick-strike': 'Snap Open' },
  signatureMove: phys('surgical-canopy', 'Surgical Canopy', 'Mechanical', 75, 100, [inflict('Bleeding', 30)]),
  ability: 'harvestProtocol',
  eligibility: "Umbrella-shaped machines that fly down on people and operate on them with hidden surgical tools.",
  dossier: {
    nickname: "Predatory Parasols",
    authors: "Cryokina",
    images: [],
  },
} satisfies ScpDefinition
