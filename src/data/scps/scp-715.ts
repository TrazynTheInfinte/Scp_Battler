import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-715',
  name: 'SCP-715',
  objectClass: 'Safe',
  wave: 22,
  types: ['Antimemetic', 'Memetic'],
  stats: { template: 'fastSpecial' },
  moves: ['take-your-face', 'negative-space', 'blinding-light', 'corrupt-file'],
  moveNames: { 'negative-space': 'Photo Negative', 'blinding-light': 'Camera Flash', 'corrupt-file': 'Retouch' },
  signatureMove: spec('take-your-face', 'Take Your Face', 'Antimemetic', 80, 100, [inflict('Amnesiac', 30)]),
  ability: 'sayCheese',
  eligibility: "A photo booth whose prints hold a thing that wears your face and slowly takes your place.",
  dossier: {
    nickname: "My Face That I May Be",
    authors: "agatharights, djkaktus",
    images: [],
  },
} satisfies ScpDefinition
