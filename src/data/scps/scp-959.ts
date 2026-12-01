import { spec, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-959',
  name: 'SCP-959',
  objectClass: 'Safe',
  wave: 27,
  types: ['Memetic', 'Antimemetic'],
  stats: { template: 'fastSpecial' },
  moves: ['worst-fear', 'negative-space', 'corrupt-file', 'blinding-light'],
  moveNames: { 'negative-space': 'Under the Bed', 'corrupt-file': 'Old Trauma', 'blinding-light': 'Lights Out' },
  signatureMove: spec('worst-fear', 'Worst Fear', 'Memetic', 80, 100, [foe({ atk: -1, spa: -1 }, 20)]),
  ability: 'dreadful',
  eligibility: "A man who always looks like whatever the onlooker fears most.",
  dossier: {
    nickname: "The Bogeyman",
    authors: "Hivemind",
    images: [],
  },
} satisfies ScpDefinition
