import { isNeutralized, type BattleState, type Dex, type SideIndex } from '../engine'

/**
 * Hidden SCPs (see GLOSSARY.md): a Hider hides the SCP in the team slot after
 * it (itself, when it's last) from its opponents until the Hider is
 * neutralized. Only what's shown changes; the battle itself never knows.
 */

/** What a Hidden SCP is called on its opponent's screen. */
export const HIDDEN_NAME = 'Hidden SCP'

/** The team's Hider, or -1 if it has none. */
export function hiderIndex(dex: Dex, team: readonly string[]): number {
  return team.findIndex((id) => dex.species[id]?.hider)
}

/** The slot the team's Hider hides (the next one, or itself when last), or null. */
export function hiddenSlot(dex: Dex, team: readonly string[]): number | null {
  const i = hiderIndex(dex, team)
  if (i < 0) return null
  return i === team.length - 1 ? i : i + 1
}

/** Whether `side`'s SCP at `teamIndex` is hidden from that side's opponent right now. */
export function isHiddenIn(dex: Dex, state: BattleState, side: SideIndex, teamIndex: number): boolean {
  const team = state.sides[side].team
  const ids = team.map((c) => c.speciesId)
  if (hiddenSlot(dex, ids) !== teamIndex) return false
  return !isNeutralized(team[hiderIndex(dex, ids)])
}

/** A team and its Equipment as its opponent can see them before the battle: the Hidden SCP left out. */
export function visibleTeam(
  dex: Dex,
  team: readonly string[],
  equipment: readonly (string | null)[],
): { team: string[]; equipment: (string | null)[] } {
  const slot = hiddenSlot(dex, team)
  const keep = (_: unknown, i: number) => i !== slot
  return { team: team.filter(keep), equipment: team.map((_, i) => equipment[i] ?? null).filter(keep) }
}
