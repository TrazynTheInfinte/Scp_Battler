import { spec, inflict } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-595',
  name: 'SCP-595',
  objectClass: 'Euclid',
  wave: 19,
  types: ['Kinetic', 'Reality'],
  stats: { template: 'slowSpecial' },
  moves: ['warp-salvo', 'refine', 'blink', 'negative-space'],
  moveNames: { refine: 'Phase Shift', blink: 'Teleport', 'negative-space': 'Vanish' },
  signatureMove: { ...spec('warp-salvo', 'Warp Salvo', 'Kinetic', 120, 100, [inflict('Irradiated', 30)]), charge: true },
  ability: 'leadShielding',
  eligibility: "A WWII destroyer escort whose anomalous shells teleport it and irradiate their targets.",
  dossier: {
    nickname: "Teleporting Destroyer",
    authors: "Waxx",
    images: [],
  },
} satisfies ScpDefinition
