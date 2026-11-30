import type { GiftKind, MoveData, ObjectClass, SpeciesData, Stats } from '../engine'
import type { ImageCredit } from './dossiers'
import type { StatTemplateId } from './statTemplates'

/** How an SCP's base stats are set: a stat template scaled to the class total, with small tweaks that net to 0. */
export interface StatSpec {
  template: StatTemplateId
  tweaks?: Partial<Stats>
}

/**
 * Everything about one roster SCP, in one file under scps/ (named after its
 * id). The roster picks these files up automatically; scps.test.ts validates
 * each one.
 */
export interface ScpDefinition {
  /** e.g. 'scp-173', or 'op-<name>' for an Operative; the file must be named `<id>.ts`. */
  id: string
  /** e.g. 'SCP-173', or an Operative's own name (e.g. 'MTF Operative'). */
  name: string
  objectClass: ObjectClass
  /** The Wave (see GLOSSARY.md) it joined in; the balance test focuses on the newest. */
  wave: number
  types: SpeciesData['types']
  stats: StatSpec
  /** Four distinct move ids: Move Pool moves, plus the signature move's id if it has one. */
  moves: SpeciesData['moves']
  /**
   * Its own names for shared Move Pool moves (move id -> name), so a pool move
   * reads as something this SCP would do. Only the name changes; signature
   * moves can't be renamed (they're already its own).
   */
  moveNames?: Readonly<Record<string, string>>
  /** Its one Signature Move (see GLOSSARY.md), if any. */
  signatureMove?: MoveData
  /**
   * A Gift SCP (see GLOSSARY.md): an original SCP only Accounts holding a
   * Grant for it can use. Its id is `gift-<name>`.
   */
  gift?: GiftKind
  /** A Hider (see GLOSSARY.md): the slot after it in the team is a Hidden SCP to its opponents. */
  hider?: true
  /** Gift SCPs only: their own original moves (any number, unlike a Signature Move). */
  ownMoves?: readonly MoveData[]
  /** Id of an ability in abilities.ts. */
  ability: string
  /** Why it meets the Eligibility rule (see GLOSSARY.md), or for an Operative why it was chosen: how it would fight. */
  eligibility: string
  dossier: {
    /** Community nickname, shown as a subtitle. Not from the article text. */
    nickname: string
    /** Exactly as credited on the article's licensing box. */
    authors: string
    /** Defaults to https://scp-wiki.wikidot.com/<id>. */
    wikiUrl?: string
    /**
     * The wiki article has mature content (the wiki flags it). The game never
     * uses that content; this only adds a warning next to the article link.
     */
    mature?: boolean
    /** Images whose licensing box allows reuse. */
    images: readonly ImageCredit[]
    /** Which of `images` (by filename) the game shows, resized to public/scp/<id>.jpg. */
    art?: string
  }
}
