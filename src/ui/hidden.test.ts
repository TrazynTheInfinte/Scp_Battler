import { describe, expect, it } from 'vitest'
import { ENGINEER_BLIND_START, VOICE_LINES } from '../ai/voiceLines'
import { ROSTER } from '../data/roster'
import { createBattle, type BattleEvent, type BattleState, type Dex } from '../engine'
import { framesFor } from './playback'
import { padTeam } from '../engine/testing/teams'
import { formatEvents, shownName } from './battleLog'
import { planText } from './battleDriver'
import type { Session } from './battleController'
import { HIDDEN_NAME, hiddenSlot, isHiddenIn, visibleTeam } from './hidden'
import { openingLine } from './voice'

/** A test Hider: SCP-999's kit with the Hider flag. */
const HIDER = 'test-hider'
const dex: Dex = { ...ROSTER, species: { ...ROSTER.species, [HIDER]: { ...ROSTER.species['scp-999'], id: HIDER, hider: true } } }
const first = () => 0

/** Pads with roster SCPs only, so the test Hider is never padding. */
const pad = (team: string[]) => padTeam(ROSTER, team)
/** The opponent (side 1) fields `hostile`, leading with its first SCP. */
const battle = (hostile: string[], player = ['scp-173', 'scp-131', 'scp-914']): BattleState =>
  createBattle(dex, [pad(player), pad(hostile)], [0, 0], 1)

describe('Hidden SCPs', () => {
  it('a Hider hides the next slot, or itself when last', () => {
    expect(hiddenSlot(dex, ['scp-173', HIDER, 'scp-682', 'scp-131'])).toBe(2)
    expect(hiddenSlot(dex, ['scp-173', 'scp-682', HIDER])).toBe(2)
    expect(hiddenSlot(dex, ['scp-173', 'scp-682'])).toBeNull()
  })

  it("leaves the Hidden SCP and its Equipment out of what the opponent can plan against", () => {
    expect(visibleTeam(dex, ['scp-173', HIDER, 'scp-682'], ['a', 'b', 'c'])).toEqual({
      team: ['scp-173', HIDER],
      equipment: ['a', 'b'],
    })
  })

  it("hides the opponent's Hidden SCP in the log: its name, moves, ability and Equipment", () => {
    // The Hider is in slot 1, so slot 2 (SCP-173) is hidden.
    const s = battle(['scp-682', HIDER, 'scp-173', 'scp-131'])
    const lines = formatEvents(
      s,
      [
        { type: 'switch', side: 1, from: 0, to: 2 },
        { type: 'move', side: 1, moveId: 'neck-snap' },
        { type: 'ability', side: 1, abilityId: ROSTER.species['scp-173'].ability! },
        { type: 'equipment', side: 1, equipmentId: 'riotShield' },
      ],
      dex,
    )
    expect(lines.join(' ')).not.toContain('SCP-173')
    expect(lines).toEqual([
      `The hostile site withdrew SCP-682 and deployed ${HIDDEN_NAME}.`,
      `Hostile ${HIDDEN_NAME} used a move.`,
      `Hostile ${HIDDEN_NAME}'s ability!`,
      `Hostile ${HIDDEN_NAME}'s Equipment!`,
    ])
  })

  it('reveals the Hidden SCP when its Hider is neutralized', () => {
    const s = battle([HIDER, 'scp-173', 'scp-682', 'scp-131'])
    expect(isHiddenIn(dex, s, 1, 1)).toBe(true)
    const lines = formatEvents(
      s,
      [
        { type: 'neutralized', side: 1, teamIndex: 0 },
        { type: 'replace', side: 1, to: 1 },
        { type: 'move', side: 1, moveId: 'neck-snap' },
      ],
      dex,
    )
    expect(lines).toEqual([
      'Hostile SCP-999 was neutralized.',
      'The Hidden SCP is revealed: SCP-173!',
      'The hostile site deployed SCP-173.',
      'Hostile SCP-173 used Neck Snap.',
    ])
    const down = { ...s, sides: [s.sides[0], { ...s.sides[1], team: s.sides[1].team.map((c, i) => (i === 0 ? { ...c, hp: 0 } : c)) }] } as BattleState
    expect(isHiddenIn(dex, down, 1, 1)).toBe(false)
  })

  it('a Hider that hides itself stays unnamed until it falls', () => {
    const s = battle([...pad(['scp-173']).slice(0, 5), HIDER])
    expect(shownName(dex, s, 1, 5)).toBe(HIDDEN_NAME)
    expect(formatEvents(s, [{ type: 'neutralized', side: 1, teamIndex: 5 }], dex)).toEqual([
      `Hostile ${HIDDEN_NAME} was neutralized.`,
      'The Hidden SCP is revealed: SCP-999!',
    ])
  })

  it("never hides the player's own SCPs from the player", () => {
    const s = battle(['scp-173', 'scp-682'], ['scp-131', HIDER, 'scp-173'])
    expect(formatEvents(s, [{ type: 'switch', side: 0, from: 0, to: 2 }], dex)).toEqual([
      'You withdrew SCP-131 and deployed SCP-173.',
    ])
  })

  it("keeps the Trainer's announced move vague while its SCP is hidden", () => {
    const s = battle(['scp-173', HIDER, 'scp-682', 'scp-131'])
    const session = (plan: Session['plan'], state = s) =>
      ({ dex, state, plan, opponent: { kind: 'trainer', tag: 'Trainer', name: 'Trainer' } }) as unknown as Session
    expect(planText(session({ kind: 'switch', teamIndex: 2 }))).toBe(`Trainer will switch to ${HIDDEN_NAME}.`)
    const onHidden = { ...s, sides: [s.sides[0], { ...s.sides[1], active: 2 }] } as BattleState
    expect(planText(session({ kind: 'move', moveIndex: 0 }, onHidden))).toBe('Trainer will use a move.')
  })

  it('The Engineer opens with a complaint when the player brings a Hidden SCP', () => {
    expect(ENGINEER_BLIND_START).toContain(openingLine('engineer', dex, battle(['scp-173'], ['scp-131', HIDER]), first))
    expect(VOICE_LINES.engineer.start).toContain(openingLine('engineer', dex, battle(['scp-173'], ['scp-131', 'scp-173']), first))
    // Other bots greet as usual.
    expect(VOICE_LINES.mtf.start).toContain(openingLine('mtf', dex, battle(['scp-173'], ['scp-131', HIDER]), first))
  })
})

describe('Hidden SCPs in playback', () => {
  it('shows the same lines event by event as the full log', () => {
    const s = battle([...pad(['scp-173']).slice(0, 5), HIDER])
    const onHider = { ...s, sides: [s.sides[0], { ...s.sides[1], active: 5 }] } as BattleState
    const hp = onHider.sides[1].team[5].stats.hp
    const step = {
      before: onHider,
      after: onHider,
      events: [
        { type: 'damage', side: 1, amount: hp, hpAfter: 0, effectiveness: 1, crit: false },
        { type: 'neutralized', side: 1, teamIndex: 5 },
      ] as BattleEvent[],
      lines: [],
    }
    const played = framesFor([step], dex).flatMap((f) => f.lines)
    expect(played).toEqual(formatEvents(onHider, step.events, dex))
    expect(played.slice(1)).toEqual([`Hostile ${HIDDEN_NAME} was neutralized.`, 'The Hidden SCP is revealed: SCP-999!'])
  })
})
