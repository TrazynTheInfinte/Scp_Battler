import { spec } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-605',
  name: 'SCP-605',
  objectClass: 'Euclid',
  wave: 19,
  types: ['Thaumic', 'Kinetic'],
  stats: { template: 'specialBruiser' },
  moves: ['downpour', 'overcharge', 'smite', 'obscure'],
  moveNames: { overcharge: 'Thunderhead', smite: 'Lightning Strike', obscure: 'Fog Bank' },
  signatureMove: spec('downpour', 'Downpour', 'Thaumic', 85, 100),
  ability: 'stormFront',
  eligibility: "A predatory storm cloud that hunts people from the sky.",
  dossier: {
    nickname: "Living Storm Cloud",
    authors: "Aelanna",
    images: [],
  },
} satisfies ScpDefinition
