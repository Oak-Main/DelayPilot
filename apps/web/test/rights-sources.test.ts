/** Keeps the public statements about regulatory sources in step with the registry behind them. */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

import matrix from '../../../data/rights/sources/statutory-reference-matrix.json'
import registry from '../../../data/rights/sources/registry.json'
import { registryCounts } from '../src/components/source-registry.ts'

const read = (path: string): string =>
  readFileSync(fileURLToPath(new URL(`../src/${path}`, import.meta.url)), 'utf8')

describe('regulatory source statements', () => {
  it('declares the counts its records support', () => {
    const active = registry.sources.filter((source) => source.status === 'active').length
    expect(registry.sourceCount).toBe(registryCounts.total)
    expect(registry.verifiedSourceCount).toBe(registryCounts.verified)
    expect(registry.activeSourceCount).toBe(active)
  })

  it('backs the comparison table with checked sources that are still within their review date', () => {
    const today = new Date().toISOString().slice(0, 10)
    for (const id of [...matrix.rows.map((row) => row.sourceId), matrix.noteSourceId]) {
      const source = registry.sources.find((record) => record.id === id)
      expect(source?.status, id).toBe('active')
      const due = source?.nextReviewDue ?? ''
      expect(due >= today, `${id} was due for review on ${due}: reread it`).toBe(true)
    }
  })

  it('does not deny amounts or checked sources that the pages show', () => {
    const copy = [
      'content/passenger-rights/overview.md',
      'lib/copy/pages.ts',
      'pages/editorial-policy.astro',
    ]
      .map(read)
      .join('\n')
    expect(copy).not.toMatch(/contains no amount|no source here carries a verified date/)
    expect(copy).not.toMatch(
      /not one primary source has been opened|none of those entries has been/,
    )
  })

  it('states when the EU reform applies', () => {
    expect(matrix.adoptedVsEffectiveNote).toContain('2026/2202')
    expect(matrix.adoptedVsEffectiveNote).toContain('does not apply until October 23, 2027')
  })
})
