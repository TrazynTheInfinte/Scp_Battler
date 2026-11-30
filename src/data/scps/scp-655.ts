import { phys } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-655',
  name: 'SCP-655',
  objectClass: 'Keter',
  wave: 20,
  types: ['Reality', 'Antimemetic'],
  stats: { template: 'fastPhysical' },
  moves: ['scribble-slash', 'blink', 'ambush', 'quick-strike'],
  moveNames: { blink: 'Through the Page', ambush: 'Pounce', 'quick-strike': 'Scratch' },
  signatureMove: phys('scribble-slash', 'Scribble Slash', 'Reality', 85, 100),
  ability: 'drawnThing',
  eligibility: "A hostile scribbled creature that tore its way out of a drawing to hunt.",
  dossier: {
    nickname: "Rip in the Fabric",
    authors: "ubergoober",
    images: [],
  },
} satisfies ScpDefinition
