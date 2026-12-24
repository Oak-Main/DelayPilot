import { readdirSync, readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { guideGroups, homepageGuides } from '../src/components/guide-lists.ts'

const directory = new URL('../src/content/guides/', import.meta.url)
const published = readdirSync(directory)
  .filter((name) => name.endsWith('.md'))
  .filter((name) =>
    /^status: ['"]?published['"]?$/m.test(readFileSync(new URL(name, directory), 'utf8')),
  )
  .map((name) => name.replace(/\.md$/, ''))
  .sort()

describe('guide lists', () => {
  it('puts every published guide in exactly one group of the guides index', () => {
    const grouped = guideGroups.flatMap((group) => [...group.guides]).sort()
    expect(grouped).toEqual(published)
  })

  it('selects only published guides for the homepage', () => {
    for (const id of homepageGuides) expect(published).toContain(id)
  })
})
