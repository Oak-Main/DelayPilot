/**
 * Rule slots: every `{{rule:…}}` token in the content resolves to a checked value, and the build
 * stops when one does not.
 */

import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

import registry from '../../../data/rights/sources/registry.json'
import {
  resolveRuleSlots,
  ruleJurisdictions,
  ruleSlotsIn,
  ruleValuesReviewedAt,
} from '../src/components/rule-slots.ts'

const CONTENT = fileURLToPath(new URL('../src/content/', import.meta.url))

describe('the resolver', () => {
  it('leaves a body with no slot alone', () => {
    expect(resolveRuleSlots('guides/example', '<p>No slot, {{a}}.</p>')).toEqual({
      html: '<p>No slot, {{a}}.</p>',
      instruments: [],
    })
  })

  it('puts the value in and names the instrument once', () => {
    const { html, instruments } = resolveRuleSlots(
      'guides/example',
      '<p>{{rule:eu:current.version}}. {{ rule:eu:delay.reimbursementThreshold }}</p>',
    )
    expect(html).toBe('<p>Regulation (EC) No 261/2004. A departure delay of 5 hours or more.</p>')
    expect(instruments).toEqual(['European Union: Regulation (EC) No 261/2004'])
  })

  it('throws on a slot with no value, naming the entry and the token', () => {
    expect(() =>
      resolveRuleSlots('guides/example', 'After {{rule:us:refund.nonsense}} and {{rule:fr:a.b}}.'),
    ).toThrow(/guides\/example has 2 unresolved rule slot.*\{\{rule:us:refund\.nonsense\}\}/s)
  })
})

async function entries(directory: string): Promise<{ id: string; raw: string }[]> {
  const names = (await readdir(join(CONTENT, directory))).filter((name) => name.endsWith('.md'))
  return Promise.all(
    names.map(async (name) => ({
      id: `${directory}/${name}`,
      raw: await readFile(join(CONTENT, directory, name), 'utf8'),
    })),
  )
}

describe('the real content collection', () => {
  it('has a value for every slot, and a slot for every value', async () => {
    const all = [...(await entries('guides')), ...(await entries('passenger-rights'))]
    const used = new Set<string>()
    for (const { id, raw } of all) {
      expect(() => resolveRuleSlots(id, raw)).not.toThrow()
      for (const [jurisdiction, path] of ruleSlotsIn(raw)) used.add(`${jurisdiction}:${path}`)
    }
    const known = Object.entries(ruleJurisdictions).flatMap(([jurisdiction, set]) =>
      Object.keys(set.values).map((path) => `${jurisdiction}:${path}`),
    )
    expect([...used].sort()).toEqual(known.sort())
  })

  it('lists the source of every value among the sources of the page that shows it', async () => {
    const all = [...(await entries('guides')), ...(await entries('passenger-rights'))]
    for (const { id, raw } of all) {
      const front = raw.slice(0, raw.indexOf('\n---', 3))
      for (const [jurisdiction, path] of ruleSlotsIn(raw)) {
        const sources = ruleJurisdictions[jurisdiction]?.values[path]?.sourceIds ?? []
        for (const source of sources)
          expect(front, `${id} shows ${jurisdiction}:${path}`).toContain(`  - ${source}\n`)
      }
    }
  })
})

describe('the values', () => {
  it('rest on primary sources read by the check date and still within their review date', () => {
    const today = new Date().toISOString().slice(0, 10)
    const ids = Object.values(ruleJurisdictions).flatMap((set) =>
      Object.values(set.values).flatMap((value) => value.sourceIds),
    )
    for (const id of new Set(ids)) {
      const source = registry.sources.find((record) => record.id === id)
      expect(source?.status, id).toBe('active')
      expect(source?.citableForRuleValues, id).toBe(true)
      expect((source?.lastVerifiedAt ?? '') >= ruleValuesReviewedAt, id).toBe(true)
      const due = source?.nextReviewDue ?? ''
      expect(due >= today, `${id} was due for review on ${due}: reread it`).toBe(true)
    }
  })
})
