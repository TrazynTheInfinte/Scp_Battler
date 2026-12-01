import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-836',
  name: 'SCP-836',
  objectClass: 'Keter',
  wave: 24,
  types: ['Mechanical', 'Temporal'],
  stats: { template: 'physicalBruiser' },
  moves: ['concrete-tumor', 'corrosive-touch', 'roll-out', 'unmake'],
  moveNames: { 'corrosive-touch': 'Spalling', 'roll-out': 'Collapse', unmake: 'Swell' },
  signatureMove: phys('concrete-tumor', 'Concrete Tumor', 'Temporal', 85, 100, [foe({ def: -1 }, 30)]),
  ability: 'metastasis',
  eligibility: "A cancer of brick and concrete that swells through old buildings until they fall.",
  dossier: {
    nickname: "Structural Cancer",
    authors: "DisaffectedFeline",
    images: [],
  },
} satisfies ScpDefinition
