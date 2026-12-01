import { phys, foe } from '../moves'
import type { ScpDefinition } from '../scp'

export default {
  id: 'scp-940',
  name: 'SCP-940',
  objectClass: 'Keter',
  wave: 26,
  types: ['Thaumic', 'Memetic'],
  stats: { template: 'physicalBruiser' },
  moves: ['puppet-strings', 'bone-saw', 'contagious-joy', 'tickle'],
  moveNames: { 'bone-saw': 'Leg Spear', 'contagious-joy': 'Marionette Dance', tickle: 'Crawl' },
  signatureMove: phys('puppet-strings', 'Puppet Strings', 'Thaumic', 85, 100, [foe({ atk: -1 }, 30)]),
  ability: 'stringsAttached',
  eligibility: "Huge parasitoid spiders that ride and steer their hosts like marionettes.",
  dossier: {
    nickname: "Araneae Marionettes",
    authors: "Adam Smascher, Sabitsuki, S D Locke, TroyL",
    images: [],
  },
} satisfies ScpDefinition
