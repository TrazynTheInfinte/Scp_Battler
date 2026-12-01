import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-906',
  name: 'SCP-906',
  objectClass: 'Euclid',
  wave: 25,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['scour', 'crimson-residue', 'flurry', 'leech'],
  moveNames: { 'crimson-residue': 'Writhe', flurry: 'Worm Lash', leech: 'Consume' },
  signatureMove: phys('scour', 'Scour', 'Biological', 85, 100, [foe({ def: -1 }, 30)]),
  ability: 'writhingMass',
  eligibility: "A swarm of worms that walks as a crude human figure and strips anything it covers to the bone.",
  dossier: {
    nickname: "Scouring Hive",
    authors: "Veerdin",
    images: [],
  },
} satisfies ScpDefinition
