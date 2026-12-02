/**
 * Updates (see GLOSSARY.md): the player-facing changelog, newest first.
 * Returning players see each new entry once, in a popup on the title screen
 * (src/ui/updateNotice.ts). Add an entry with any release players would
 * notice, such as a wave or a new feature; ids must be unique and never reused.
 */
export interface Update {
  id: string
  /** YYYY-MM-DD. */
  date: string
  title: string
  added?: readonly string[]
  changed?: readonly string[]
  removed?: readonly string[]
}

export const UPDATES: readonly Update[] = [
  {
    id: '2026-12-02-team-builder',
    date: '2026-12-02',
    title: 'Team Builder tweaks',
    added: ['Sort the SCP list by number as well as by object class.'],
    changed: [
      'On PC, the SCP list and your team panel now scroll separately.',
      'The Equipment panel is bigger, so its descriptions are easier to read.',
    ],
  },
  {
    id: '2026-11-30-wave-29',
    date: '2026-11-30',
    title: 'Wave 29',
    added: ['12 new SCPs: 1027, 1028, 1030, 1033, 1036, 1045, 1048, 1049, 1051, 1060, 1068 and 1087.'],
  },
  {
    id: '2026-11-30-wave-28',
    date: '2026-11-30',
    title: 'Wave 28',
    added: ['12 new SCPs: 986, 990, 994, 995, 1000, 1001, 1002, 1006, 1009, 1013, 1019 and 1026.'],
  },
  {
    id: '2026-11-30-wave-27',
    date: '2026-11-30',
    title: 'Wave 27',
    added: ['12 new SCPs: 947, 953, 954, 955, 957, 959, 966, 967, 968, 972, 973 and 984.'],
  },
  {
    id: '2026-11-30-wave-26',
    date: '2026-11-30',
    title: 'Wave 26',
    added: ['13 new SCPs: 919, 925, 927, 928, 929, 930, 932, 937, 938, 939, 940, 941 and 945.'],
  },
  {
    id: '2026-11-30-wave-25',
    date: '2026-11-30',
    title: 'Wave 25',
    added: ['13 new SCPs: 843, 845, 848, 851, 856, 861, 870, 875, 882, 885, 906, 912 and 913.'],
  },
  {
    id: '2026-11-30-wave-24',
    date: '2026-11-30',
    title: 'Wave 24',
    added: ['13 new SCPs: 795, 799, 802, 803, 808, 811, 813, 816, 820, 822, 824, 831 and 836.'],
  },
  {
    id: '2026-11-30-wave-23',
    date: '2026-11-30',
    title: 'Wave 23',
    added: ['13 new SCPs: 740, 741, 742, 745, 749, 751, 754, 770, 772, 775, 783, 788 and 790.'],
  },
  {
    id: '2026-11-30-wave-22',
    date: '2026-11-30',
    title: 'Wave 22',
    added: ['12 new SCPs: 697, 701, 705, 708, 712, 715, 716, 718, 722, 726, 727 and 737.'],
    changed: ["Fixed a battle getting stuck when Traps neutralized the opponent's replacement as it entered."],
  },
  {
    id: '2026-11-30-wave-21',
    date: '2026-11-30',
    title: 'Wave 21',
    added: ['12 new SCPs: 658, 659, 667, 668, 671, 672, 673, 679, 681, 684, 688 and 689.'],
  },
  {
    id: '2026-11-30-wave-20',
    date: '2026-11-30',
    title: 'Wave 20: Hidden SCPs',
    added: [
      '12 new SCPs: 610, 617, 621, 625, 631, 633, 640, 645, 647, 649, 655 and 2521.',
      'SCP-2521 hides the SCP in the slot after it (or itself, if it is last) from your opponent: name, class, types, stats, moves and Equipment, until SCP-2521 is neutralized.',
    ],
  },
  {
    id: '2026-11-29-wave-19',
    date: '2026-11-29',
    title: 'Wave 19',
    added: ['12 new SCPs: 572, 575, 577, 582, 588, 591, 594, 595, 605, 607, 609 and 612.'],
    changed: ['SCP-8274: Metamorphosis now raises Special Defense instead of Speed.'],
  },
  {
    id: '2026-11-28-wave-18',
    date: '2026-11-28',
    title: 'Wave 18',
    added: ['12 new SCPs: 531, 532, 534, 538, 540, 542, 548, 549, 550, 553, 569 and 571.'],
    changed: ['SCP-058 and SCP-165 trade their stat-boosting move for an attack.'],
  },
  {
    id: '2026-11-26-wave-17',
    date: '2026-11-26',
    title: 'Wave 17',
    added: ['12 new SCPs: 495, 496, 499, 503, 504, 505, 511, 516, 517, 522, 525 and 526.'],
  },
  {
    id: '2026-11-26-engineer',
    date: '2026-11-26',
    title: 'The Personality Update',
    added: [
      'A new opponent: The Engineer. Using the peak of ingenuity, no containment can hold back the Chaos Insurgency.',
      'Every single-player opponent now reacts to the battle with its own lines.',
    ],
  },
  {
    id: '2026-11-26-wave-16',
    date: '2026-11-26',
    title: 'Wave 16: new statuses and mechanics',
    added: [
      '12 new SCPs: 448, 452, 457, 460, 463, 469, 477, 478, 485, 486, 488 and 489.',
      'Two new statuses: Burning (1/16 HP a turn, weaker Physical moves) and Irradiated (damage that grows each turn until it switches out).',
      'New kinds of moves: Priority (goes first), Multi-hit (2–5 hits), Draining (heals from damage), Charge (a turn to charge, then a huge hit) and Traps (hurt every SCP that switches in).',
      'Six new pieces of Equipment: Kevlar Vest, Psionic Dampener, Thermal Blanket, Lead-Lined Suit, Mine Detector and Tranquilizer Rounds.',
    ],
    changed: [
      'SCP-6218, 7606, 7798, 9380 and 9743 each trade a move for a Charge move.',
      'SCP-9412 and SCP-9747: Special Attack down, Special Defense up.',
    ],
  },
  {
    id: '2026-11-26-wave-15',
    date: '2026-11-26',
    title: 'Wave 15',
    added: ['12 new SCPs: 387, 390, 399, 403, 408, 409, 421, 422, 424, 428, 435 and 439.'],
  },
  {
    id: '2026-11-26-wave-14',
    date: '2026-11-26',
    title: 'Wave 14',
    added: ['12 new SCPs: 323, 326, 334, 337, 339, 346, 352, 353, 355, 359, 363 and 371.'],
  },
  {
    id: '2026-11-26-wave-13',
    date: '2026-11-26',
    title: 'Wave 13',
    added: ['12 new SCPs: 278, 280, 285, 293, 295, 299, 303, 305, 307, 309, 312 and 314.'],
    changed: ['SCP-8274: Special Attack down, Special Defense up.'],
  },
  {
    id: '2026-11-26-scp-details',
    date: '2026-11-26',
    title: 'Scout the opposition',
    added: [
      "Tap an opponent's SCP in Team Preview to see its stats, ability and moves.",
      "In battle, tap ⓘ next to either active SCP, or beside your SCPs when switching, to see the same plus its current stat changes.",
    ],
  },
  {
    id: '2026-11-26-waves-10-12',
    date: '2026-11-26',
    title: 'Waves 10–12 and new opponents',
    added: [
      '24 new SCPs: wave 10 (097, 102, 134, 146, 166, 169, 191, 219, 233, 234, 236, 239) and wave 12 (244, 247, 250, 252, 255, 262, 263, 265, 266, 273, 274, 275).',
      'Pick your single-player opponent in the Team Builder: Scientist, Trainer, Mobile Task Force, O5 Council Member or Reality Bender.',
      "This What's New popup.",
    ],
    changed: ['SCP-8395: Attack down, Special Defense up.'],
  },
]
