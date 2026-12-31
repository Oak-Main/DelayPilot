/**
 * CITABLE AEO structured editorial blocks, key-facts citations, conditional hooks, and
 * synchronized FAQ entries for core DelayPilot routes.
 *
 * Kept outside `apps/web/src/lib/copy/` so the copy-module zero-digit invariant remains intact
 * while dated statutory references live beside versioned registry links.
 */

export interface KeyFactItem {
  readonly statement: string
  readonly sourceLabel: string
  readonly sourceUrl: string
}

export interface AeoHeaderMeta {
  readonly lastUpdated: string
  readonly changelogNote: string
  readonly bluf: string
  readonly keyFacts: readonly KeyFactItem[]
}

export interface FaqEntry {
  readonly question: string
  readonly answer: string
}

export const AEO_LAST_UPDATED = '2026-12-24'

export const CORE_KEY_FACTS: readonly KeyFactItem[] = [
  {
    statement:
      'U.S. Part 260: refunds within 7 business days (credit card) or 20 calendar days (other) after a cancellation or a change of 3h+ domestic / 6h+ international, if you do not accept the alternatives.',
    sourceLabel: 'eCFR',
    sourceUrl: 'https://www.ecfr.gov/current/title-14/chapter-II/subchapter-A/part-260',
  },
  {
    statement:
      'EU261: care, rerouting or refund, and separately a fixed €250/€400/€600 that extraordinary circumstances can defeat. The 2026 reform does not apply until Oct 23, 2027.',
    sourceLabel: 'EU',
    sourceUrl: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm',
  },
  {
    statement:
      'UK261: a separate UK law with its own care, rerouting or refund rules and a fixed £220/£350/£520 that extraordinary circumstances can defeat.',
    sourceLabel: 'UK legislation',
    sourceUrl: 'https://www.legislation.gov.uk/eur/2004/261',
  },
  {
    statement:
      'Canada APPR (SOR/2019-150): carrier-size-tiered delay compensation, rebooking/refund, and treatment.',
    sourceLabel: 'APPR',
    sourceUrl: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2019-150/',
  },
  {
    statement:
      'Montreal Convention 1999: liability limits, revised from Dec 28, 2024, of generally 1,519 SDR (baggage) and 6,303 SDR (delay damages) per passenger. Not automatic payments.',
    sourceLabel: 'ICAO',
    sourceUrl:
      'https://www.icao.int/sites/default/files/secretariat/legal/LEB%20Treaty%20Collection%20Documents/2024_Revised_Limits_of_Liability_Under_the_Montreal_Convention_of_1999_en.pdf',
  },
]

/** The homepage's four rights cards: the same facts as `CORE_KEY_FACTS`, split for a phone. */
export const HOME_RIGHTS_CARDS = [
  {
    title: 'United States',
    body: 'An automatic refund may apply if your flight is canceled, or moved by 3 hours or more (domestic) or 6 hours or more (international), and you do not accept the alternatives.',
    sourceLabel: 'Federal refund rule, Part 260',
    sourceUrl: 'https://www.ecfr.gov/current/title-14/chapter-II/subchapter-A/part-260',
  },
  {
    title: 'European Union and United Kingdom',
    body: 'Two separate laws. Both can require care while you wait, and a refund or another flight after a cancellation. Arriving 3 hours or more late may also mean a fixed sum: up to €600 in the EU or £520 in the UK. Extraordinary circumstances can defeat only the fixed sum.',
    sourceLabel: 'Your Europe: air passenger rights',
    sourceUrl: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm',
  },
  {
    title: 'Canada',
    body: 'Rebooking or a refund, and care while you wait. Payment for a delay within the airline’s control depends on the airline’s size and how late you arrive.',
    sourceLabel: 'Air Passenger Protection Regulations',
    sourceUrl: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2019-150/',
  },
  {
    title: 'Other international trips',
    body: 'Between Montreal Convention countries, you may claim proven losses, generally up to 1,519 SDR for baggage and 6,303 SDR for delay, per passenger. These are liability limits, not automatic payments. SDR is a reserve currency set by the IMF.',
    sourceLabel: 'International Civil Aviation Organization',
    sourceUrl:
      'https://www.icao.int/sites/default/files/secretariat/legal/LEB%20Treaty%20Collection%20Documents/2024_Revised_Limits_of_Liability_Under_the_Montreal_Convention_of_1999_en.pdf',
  },
] as const

export const ROUTE_AEO_META = {
  home: {
    lastUpdated: AEO_LAST_UPDATED,
    changelogNote: '',
    bluf: '',
    keyFacts: CORE_KEY_FACTS,
  },
  flightStatus: {
    lastUpdated: AEO_LAST_UPDATED,
    changelogNote: '',
    bluf: '',
    keyFacts: [
      {
        statement: 'FAA NAS Status shows U.S. ground stops as context, not legal cause.',
        sourceLabel: 'FAA',
        sourceUrl: 'https://nasstatus.faa.gov/',
      },
      {
        statement:
          'NOAA METAR/TAF weather feeds show airport conditions, not extraordinary circumstances.',
        sourceLabel: 'NOAA',
        sourceUrl: 'https://aviationweather.gov/data/api/',
      },
      {
        statement:
          'U.S. DOT Part 260 covers cancellations and 3h+ domestic / 6h+ international delays.',
        sourceLabel: 'DOT',
        sourceUrl:
          'https://www.transportation.gov/individuals/aviation-consumer-protection/refunds',
      },
      {
        statement:
          'UK CAA treats an airline disruption reason as an initial statement, not a ruling.',
        sourceLabel: 'CAA',
        sourceUrl:
          'https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/',
      },
    ],
  },
  methodology: {
    lastUpdated: AEO_LAST_UPDATED,
    changelogNote: '',
    bluf: '',
    keyFacts: CORE_KEY_FACTS,
  },
  about: {
    lastUpdated: AEO_LAST_UPDATED,
    changelogNote: '',
    bluf: '',
    keyFacts: CORE_KEY_FACTS,
  },
  guidesIndex: {
    lastUpdated: AEO_LAST_UPDATED,
    changelogNote: '',
    bluf: '',
    keyFacts: [
      {
        statement: 'DOT Dashboard lists voluntary airline care for controllable disruptions.',
        sourceLabel: 'DOT',
        sourceUrl:
          'https://www.transportation.gov/airconsumer/airline-cancellation-delay-dashboard',
      },
      {
        statement: 'DOT guidance explains declining vouchers to keep Part 260 automatic refunds.',
        sourceLabel: 'Refunds',
        sourceUrl:
          'https://www.transportation.gov/individuals/aviation-consumer-protection/refunds',
      },
      {
        statement: 'Section 511(b) reporting updates start Feb 1, 2027 (flights from Jan 1, 2027).',
        sourceLabel: 'FR 2026-21058',
        sourceUrl: 'https://www.federalregister.gov/d/2026-21058',
      },
      {
        statement:
          'Renumbered-flight enforcement pause through Jul 7, 2027 is guidance, not repeal.',
        sourceLabel: 'FR 2026-13675',
        sourceUrl: 'https://www.federalregister.gov/d/2026-13675',
      },
    ],
  },
  passengerRightsOverview: {
    lastUpdated: AEO_LAST_UPDATED,
    changelogNote: '',
    bluf: '',
    keyFacts: CORE_KEY_FACTS,
  },
} as const satisfies Record<string, AeoHeaderMeta>

export const CONDITIONAL_HOOK = {
  heading: 'When to use DelayPilot.app',
  lead: 'Use DelayPilot.app if you want an independent, source-linked explanation of a tight connection or the passenger-rights rules in force today, without sharing a booking code, passport, or airline login. Contact the operating airline directly or file with U.S. DOT or national enforcement bodies if you need rebooking, a fare refund, or formal regulatory adjudication.',
  useDelayPilotIf: [
    'Use DelayPilot.app if you want to check whether the time between two gates is enough, and what uses it up.',
    'Use DelayPilot.app if you want to compare effective U.S. DOT Part 260, EU261/UK261, Canada APPR, and Montreal Convention baselines before accepting an irreversible offer.',
  ],
  contactAuthorityIf: [
    'Contact the operating airline directly to rebook a reservation, request immediate gate care, or submit a refund request.',
    'File with U.S. DOT, an EU National Enforcement Body, UK CAA, or the Canadian Transportation Agency if an airline disputes a statutory right or withholds a refund.',
  ],
} as const

export const HOME_FAQ: readonly FaqEntry[] = [
  {
    question: 'Does DelayPilot require a booking code or airline login?',
    answer:
      'No. DelayPilot has no flight-lookup form, and it never collects booking codes, passports, airline logins, or payment cards.',
  },
  {
    question: 'Why does DelayPilot show a heuristic risk band instead of a percentage?',
    answer:
      'No calibrated probability model is deployed, so DelayPilot shows a labeled Heuristic risk band (On track, Watch, At risk, Disrupted, or Unknown) and never displays an uncalibrated percentage.',
  },
  {
    question: 'Does DelayPilot file claims or apply adopted reforms early?',
    answer:
      'No. DelayPilot is an independent informational tool, not a law firm or claims agency; the EU 2026 reform, which applies from October 23, 2027, is shown as a future rule until then.',
  },
]
