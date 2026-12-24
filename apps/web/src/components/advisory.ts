/**
 * When a dated advisory stops being current.
 *
 * A guide with `travelDatesEnd` records terms that cover trips up to that calendar day. After it,
 * the page stays available as a record, says that its dates have passed, and leaves the homepage.
 *
 * The advisory gives calendar dates with no time zone, so a day counts as over only once it has
 * ended in Hawaii (UTC-10), the last US zone that carriers in these advisories serve. Marking a
 * page expired while a covered trip could still depart would be the more harmful error.
 */

const HOUR_MS = 3_600_000

/** Midnight UTC at the start of the end date, plus 24 hours for the day and 10 for UTC-10. */
const HOURS_FROM_UTC_MIDNIGHT = 34

/** The instant the end date is over everywhere, or undefined for a guide with no end date. */
export function advisoryEndsAt(travelDatesEnd: string | undefined): number | undefined {
  if (travelDatesEnd === undefined) return undefined
  return Date.parse(`${travelDatesEnd}T00:00:00Z`) + HOURS_FROM_UTC_MIDNIGHT * HOUR_MS
}

export interface AdvisoryState {
  readonly passed: boolean
  /** Set only while the advisory is current: when `advisory-expiry.ts` must flip `hidden`. */
  readonly flipsAt: number | undefined
}

export function advisoryState(travelDatesEnd: string | undefined, now: Date): AdvisoryState {
  const endsAt = advisoryEndsAt(travelDatesEnd)
  const passed = endsAt !== undefined && now.getTime() >= endsAt
  return { passed, flipsAt: passed ? undefined : endsAt }
}
