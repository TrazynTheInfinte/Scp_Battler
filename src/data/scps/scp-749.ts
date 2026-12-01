import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-749',
  name: 'SCP-749',
  objectClass: 'Safe',
  wave: 23,
  types: ['Biological', 'Kinetic'],
  stats: { template: 'fastPhysical' },
  moves: ['acid-forcipules', 'tickle', 'ambush', 'crimson-residue'],
  moveNames: { tickle: 'Hundred Legs', ambush: 'Through the Wall', 'crimson-residue': 'Bore In' },
  signatureMove: phys('acid-forcipules', 'Acid Forcipules', 'Biological', 85, 100, [foe({ def: -1 }, 30)]),
  ability: 'stormHunter',
  eligibility: "A three-metre centipede with acid fangs that bores into homes to hunt during rainstorms.",
  dossier: {
    nickname: "Rain Drops",
    authors: "Heiden, Dexanote",
    images: [],
  },
} satisfies ScpDefinition
