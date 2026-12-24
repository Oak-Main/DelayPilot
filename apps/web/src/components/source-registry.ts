/**
 * The rights source registry, read at build time.
 *
 * `regulatory-source-steward` owns `data/rights/sources/registry.json` — one record per
 * registry id (`dot-refunds`, `eu-your-europe-air`, `uk-caa-delays`, …). Content frontmatter cites
 * those ids, and an article's source block has to render an AUTHORITY, the canonical address, and
 * the date the source was last verified — not an opaque slug.
 *
 * The verification date is always shown. Links are available only for active sources with a
 * recorded verification date.
 *
 * A CONTEXT SOURCE IS NEVER A LINK, AND CANNOT BECOME ONE. `resolveContextSources` returns a type
 * with no `href` at all, so a template that tries to link one fails `astro check` rather than
 * shipping a press release presented like a regulator (`DIRECTIVE.md §3.5`: a news summary never
 * outranks the regulator). That is enforcement by type rather than by reviewer attention.
 */

import registry from '../../../../data/rights/sources/registry.json'

interface RegistryRecord {
  readonly id: string
  readonly authority: string
  readonly jurisdiction: string
  readonly canonicalUrl: string
  readonly lastVerifiedAt: string | null
  readonly status: string
  /**
   * `primary` for a regulator's own record, `secondary` for something that reports ON one — a
   * press release, a news summary. `regulatory-source-steward` sets it per record.
   */
  readonly evidenceClass: string
  /** False when a record may not back a rule value, amount, threshold or effective date. */
  readonly citableForRuleValues: boolean
}

const records = new Map<string, RegistryRecord>()
for (const record of registry.sources as readonly RegistryRecord[]) {
  records.set(record.id, record)
}

export interface ResolvedSource {
  readonly id: string
  /** The publishing authority, or the id unchanged when the registry has no record for it. */
  readonly label: string
  /** The canonical address, always rendered — as a link only when `href` is set. */
  readonly address: string | undefined
  /** Set only for a source the registry records as reachable. */
  readonly href: string | undefined
  /** The verification date, or `null`, which the caller renders as "not yet verified". */
  readonly lastVerifiedAt: string | null
  /**
   * `primary` | `secondary` from the registry, or `'unknown'` when no record exists.
   *
   * Carried through so a caller can REFUSE rather than having to know: the demo fixture listed a
   * press release under "Official sources" beside a regulator record, and the registry already
   * recorded it as secondary (trust sweep F3). A fact that is in the data and not in the type is a
   * fact a reviewer has to catch.
   */
  readonly evidenceClass: string
  /** False when a record may not back a rule value, amount, threshold or effective date. */
  readonly citableForRuleValues: boolean
  /** True when no registry record exists for this id at all. */
  readonly missing: boolean
}

export const registryVersion: string = registry.registryVersion

/** Counted from the records, so no page can state a number the registry does not support. */
export const registryCounts = {
  total: records.size,
  verified: [...records.values()].filter((record) => record.lastVerifiedAt !== null).length,
} as const

export function resolveSource(id: string): ResolvedSource {
  const record = records.get(id)
  if (record === undefined) {
    return {
      id,
      label: id,
      address: undefined,
      href: undefined,
      lastVerifiedAt: null,
      // Not "primary by default": an id the registry does not know is an id nothing vouches for.
      evidenceClass: 'unknown',
      citableForRuleValues: false,
      missing: true,
    }
  }

  const reachable = record.status === 'active' && record.lastVerifiedAt !== null

  return {
    id,
    label: record.authority,
    address: record.canonicalUrl,
    href: reachable ? record.canonicalUrl : undefined,
    lastVerifiedAt: record.lastVerifiedAt,
    evidenceClass: record.evidenceClass,
    citableForRuleValues: record.citableForRuleValues,
    missing: false,
  }
}

export const resolveSources = (ids: readonly string[]): readonly ResolvedSource[] =>
  ids.map(resolveSource)

/**
 * A registry record that reports ON a rule without being it — a press release, a news summary.
 *
 * Same fields as a source, minus `href`: the address is rendered, and it is rendered as text. The
 * omission is the point, so `ArticleLayout` cannot link one even by accident.
 */
export type ResolvedContextSource = Omit<ResolvedSource, 'href'>

export function resolveContextSource(id: string): ResolvedContextSource {
  const { label, address, lastVerifiedAt, evidenceClass, citableForRuleValues, missing } =
    resolveSource(id)
  return { id, label, address, lastVerifiedAt, evidenceClass, citableForRuleValues, missing }
}

export const resolveContextSources = (ids: readonly string[]): readonly ResolvedContextSource[] =>
  ids.map(resolveContextSource)
