import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-672',
  name: 'SCP-672',
  objectClass: 'Euclid',
  wave: 21,
  types: ['Memetic', 'Reality'],
  stats: { template: 'wall' },
  moves: ['siren-dream', 'sedative', 'crimson-residue', 'calming-ooze'],
  moveNames: { sedative: 'Glow', 'crimson-residue': 'Radula Scrape', 'calming-ooze': 'Iron Shell' },
  signatureMove: spec('siren-dream', 'Siren Dream', 'Memetic', 75, 100, [foe({ spe: -1 }, 50)]),
  ability: 'coralShell',
  eligibility: "Living limestone coral that sends dreams to lure prey onto it, then scrapes them away.",
  dossier: {
    nickname: "Rock Coral",
    authors: "Robert Sandfield, Dino--Draws, SynthPanda_",
    images: [],
  },
} satisfies ScpDefinition
