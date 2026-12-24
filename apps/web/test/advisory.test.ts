import { describe, expect, it } from 'vitest'

import { advisoryState } from '../src/components/advisory.ts'

const OVER = Date.parse('2026-12-25T10:00:00Z')

describe('advisoryState', () => {
  it('stays current until the end date is over in Hawaii, and says when that is', () => {
    for (const now of ['2026-12-24T12:00:00Z', '2026-12-25T09:59:59Z']) {
      expect(advisoryState('2026-12-24', new Date(now))).toEqual({ passed: false, flipsAt: OVER })
    }
  })

  it('has passed once the end date is over, and has nothing left to flip', () => {
    for (const now of ['2026-12-25T10:00:00Z', '2026-12-31T00:00:00Z']) {
      expect(advisoryState('2026-12-24', new Date(now))).toEqual({
        passed: true,
        flipsAt: undefined,
      })
    }
  })

  it('never expires a guide without an end date', () => {
    expect(advisoryState(undefined, new Date('2030-01-01T00:00:00Z'))).toEqual({
      passed: false,
      flipsAt: undefined,
    })
  })
})
