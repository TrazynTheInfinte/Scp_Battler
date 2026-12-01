import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-742',
  name: 'SCP-742',
  objectClass: 'Keter',
  wave: 23,
  types: ['Biological', 'Memetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['blood-hunger', 'crimson-residue', 'relentless-pursuit', 'flank'],
  moveNames: { 'crimson-residue': 'Feeding Bite', 'relentless-pursuit': 'Hunt the Herd', flank: 'Pounce' },
  signatureMove: { ...phys('blood-hunger', 'Blood Hunger', 'Biological', 75, 100), drain: 0.5 },
  ability: 'compromisedImmunity',
  eligibility: "A retrovirus that turns its hosts into pale, light-shy predators that hunt and feed on people.",
  dossier: {
    nickname: "Retrovirus",
    authors: "GwenWinterheart",
    images: [],
  },
} satisfies ScpDefinition
