import { phys, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-1027',
  name: 'SCP-1027',
  objectClass: 'Euclid',
  wave: 29,
  types: ['Biological', 'Thaumic'],
  stats: { template: 'fastPhysical' },
  moves: ['nerve-lash', 'quick-strike', 'bone-saw', 'ambush'],
  moveNames: { 'quick-strike': 'Whip', 'bone-saw': 'Spinal Hook', ambush: 'Drop from Above' },
  signatureMove: phys('nerve-lash', 'Nerve Lash', 'Biological', 80, 100, [inflict('Stunned', 20)]),
  ability: 'rawNerves',
  eligibility: "A human nervous system living on its own, crawling and lashing at prey with its nerves.",
  dossier: {
    nickname: "Carnivorous CNS",
    authors: "The Raven",
    images: [],
  },
} satisfies ScpDefinition
