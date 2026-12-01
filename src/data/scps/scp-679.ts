import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-679',
  name: 'SCP-679',
  objectClass: 'Keter',
  wave: 21,
  types: ['Biological', 'Antimemetic'],
  stats: { template: 'slowSpecial' },
  moves: ['eyerot', 'acidic-bile', 'obscure', 'decay'],
  moveNames: { 'acidic-bile': 'Spore Burst', obscure: 'Bright Spots', decay: 'Fungal Bloom' },
  signatureMove: spec('eyerot', 'Eyerot', 'Biological', 85, 100, [inflict('Amnesiac', 30)]),
  ability: 'sporeSight',
  eligibility: "A fungal infection that grows through the eyes and fills its victims with false visions.",
  dossier: {
    nickname: "Eyerot",
    authors: "DrEverettMann",
    images: [],
  },
} satisfies ScpDefinition
