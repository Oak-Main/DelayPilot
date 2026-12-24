/**
 * Rule slots: where a regulatory value in an article comes from.
 *
 * Content bodies carry `{{rule:<jurisdiction>:<dotted.path>}}` tokens instead of typed figures, so a
 * value is written once, in `data/rights/values/reference-values.json`, with the registry sources it
 * was read from (`AGENTS.md §3.2`). The route shells replace each token with that text and state the
 * instrument and the check date at the top of the article.
 *
 * It FAILS CLOSED (`AGENTS.md §1.5`): a token with no value stops the build, naming the entry and the
 * token, because a raw `{{rule:…}}` must never reach a reader (`AGENTS.md §1.6`).
 *
 * These values are reference text. Nothing here assesses an individual trip.
 */

import data from '../../../../data/rights/values/reference-values.json'

const SLOT = /\{\{\s*rule:([^:}]+):([^}]+)\}\}/g

export class UnresolvedRuleSlotError extends Error {
  override readonly name = 'UnresolvedRuleSlotError'
}

interface RuleValue {
  readonly text: string
  readonly sourceIds: readonly string[]
}

interface RuleJurisdiction {
  readonly label: string
  readonly instrument: string
  readonly values: Readonly<Record<string, RuleValue>>
}

export const ruleValuesReviewedAt: string = data.reviewedAt
export const ruleJurisdictions: Readonly<Record<string, RuleJurisdiction>> = data.jurisdictions

const escapeHtml = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export interface ResolvedArticle {
  readonly html: string
  /** One line per jurisdiction whose values the article shows, for the note above the body. */
  readonly instruments: readonly string[]
}

/**
 * Replace every rule slot in rendered article HTML.
 *
 * @param id   the entry id, so a failure names the file rather than the symptom
 * @param html the article body, already rendered from Markdown
 */
export function resolveRuleSlots(id: string, html: string): ResolvedArticle {
  const missing: string[] = []
  const used = new Set<string>()

  const resolved = html.replace(SLOT, (token: string, jurisdiction: string, path: string) => {
    const set = ruleJurisdictions[jurisdiction.trim()]
    const value = set?.values[path.trim()]
    if (set === undefined || value === undefined) {
      missing.push(token)
      return token
    }
    used.add(`${set.label}: ${set.instrument}`)
    return escapeHtml(value.text)
  })

  if (missing.length > 0) {
    throw new UnresolvedRuleSlotError(
      `${id} has ${String(missing.length)} unresolved rule slot(s): ${missing.slice(0, 5).join(', ')}. ` +
        `Add each value, with its source, to data/rights/values/reference-values.json, or remove the ` +
        `sentence around it.`,
    )
  }

  return { html: resolved, instruments: [...used] }
}

/** The slots a body carries, as `[jurisdiction, path]` pairs. */
export const ruleSlotsIn = (body: string): readonly (readonly [string, string])[] =>
  [...body.matchAll(SLOT)].map((match) => [match[1]?.trim() ?? '', match[2]?.trim() ?? ''] as const)
