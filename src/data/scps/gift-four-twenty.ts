import { foe, heal, inflict, spec, status, withdraw } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'gift-four-twenty',
  name: 'SCP-ADM-5',
  objectClass: 'Euclid',
  wave: 21,
  gift: 'admin',
  types: ['Mundane', 'Memetic'],
  stats: { template: 'support' },
  moves: ['puff-puff-pass', 'hotbox', 'the-munchies', 'mellow-out'],
  ownMoves: [
    spec('puff-puff-pass', 'Puff Puff Pass', 'Memetic', 60, 100, [withdraw]),
    spec('hotbox', 'Hotbox', 'Memetic', 70, 100, [inflict('Stunned', 20)]),
    status('the-munchies', 'The Munchies', 'Mundane', null, [heal(50)]),
    status('mellow-out', 'Mellow Out', 'Memetic', 100, [foe({ atk: -1, spa: -1 })]),
  ],
  ability: 'passItAround',
  eligibility:
    'An admin gift, and a joke from the archive: a bag of the best stuff in the world. Everyone near it just... relaxes.',
  dossier: {
    nickname: 'SCP-420-J',
    authors: 'SCP Battler original',
    images: [],
  },
} satisfies ScpDefinition
