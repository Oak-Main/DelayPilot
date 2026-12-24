/** Which guides each list shows. The headings are copy, in `lib/copy/pages.ts`. */

/** The homepage shows these and any notice whose travel dates have not passed. */
export const homepageGuides: readonly string[] = [
  'flight-cancelled-what-to-do',
  'missed-connection-on-one-ticket',
  'us-automatic-refund-rules',
  'minimum-connection-time-vs-realistic-connection',
  'saving-receipts-and-evidence',
]

/** Every published guide belongs to exactly one group; `guide-groups.test.ts` checks it. */
export const guideGroups = [
  {
    id: 'when-your-flight-changes',
    guides: [
      'flight-cancelled-what-to-do',
      'holiday-weather-waivers-2026-12-22',
      'seattle-weather-waivers-2026-12-21',
      'saving-receipts-and-evidence',
      'travel-insurance-timing-and-pre-existing-disruption',
    ],
  },
  {
    id: 'connections',
    guides: [
      'missed-connection-on-one-ticket',
      'self-transfer-risk',
      'minimum-connection-time-vs-realistic-connection',
    ],
  },
  {
    id: 'refunds-and-rights',
    guides: [
      'us-automatic-refund-rules',
      'when-a-schedule-change-may-qualify-for-a-refund',
      'controllable-vs-uncontrollable-us-disruption',
      'voluntary-commitments-vs-legal-rights',
      'eu-rights-under-the-current-rule',
      'eu-2026-reform-timeline',
      'uk261-delay-and-cancellation',
      'canada-appr-delay-and-cancellation',
    ],
  },
  {
    id: 'flight-information',
    guides: [
      'what-an-faa-ground-stop-means',
      'metar-taf-terms',
      'data-freshness-and-provider-limits',
      'how-delaypilot-estimates-connection-risk',
      'how-delaypilot-estimates-disruption-risk',
    ],
  },
] as const
