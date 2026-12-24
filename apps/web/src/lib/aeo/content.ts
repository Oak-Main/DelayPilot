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
      'U.S. Part 260: automatic refunds in 7 business days (credit) or 20 calendar days (other) after cancellation or 3h+ domestic / 6h+ international change.',
    sourceLabel: 'eCFR',
    sourceUrl: 'https://www.ecfr.gov/current/title-14/chapter-II/subchapter-A/part-260',
  },
  {
    statement:
      'EU261 & UK261: care, rerouting/refund, and €250/€400/€600 or £220/£350/£520 barring extraordinary circumstances; EU 2026 reform applies from Oct 23, 2027.',
    sourceLabel: 'EU',
    sourceUrl: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm',
  },
  {
    statement:
      'Canada APPR (SOR/2019-150): carrier-size-tiered delay compensation, rebooking/refund, and treatment.',
    sourceLabel: 'APPR',
    sourceUrl: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2019-150/',
  },
  {
    statement:
      'Montreal Convention (Dec 28, 2024): 1,519 SDR baggage and 6,303 SDR delay damages per passenger.',
    sourceLabel: 'ICAO',
    sourceUrl: 'https://www.icao.int/',
  },
]

export const ROUTE_AEO_META = {
  home: {
    lastUpdated: AEO_LAST_UPDATED,
    changelogNote: 'Holiday guide stamps and statutory baselines refreshed.',
    bluf: 'DelayPilot.app is an independent flight-disruption tool pairing public flight status, connection-slack math, and versioned passenger-rights baselines with no booking code required. Every figure carries one of six provenance labels (Live, Cached, Stale, Demo, Unavailable, Heuristic risk band) and no uncalibrated probability percentage is shown.',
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
  lead: 'Use DelayPilot.app if you want an independent, source-linked read of provenance labels, connection slack, and currently effective passenger-rights baselines without sharing a booking code, passport, or airline login. Contact the operating airline directly or file with U.S. DOT or national enforcement bodies if you need rebooking, a fare refund, or formal regulatory adjudication.',
  useDelayPilotIf: [
    'Use DelayPilot.app if you need connection slack decomposed into Measured, Policy-derived, Airport-derived, and Estimated components.',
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
      'No. DelayPilot uses only public flight details (airline, flight number, departure date) and never collects booking codes, passports, airline logins, or payment cards.',
  },
  {
    question: 'Why does DelayPilot show a heuristic risk band instead of a percentage?',
    answer:
      'No calibrated probability model is deployed, so DelayPilot shows a labeled Heuristic risk band (On track, Watch, At risk, Disrupted, or Unknown) and never displays an uncalibrated percentage.',
  },
  {
    question: 'Does DelayPilot file claims or apply adopted reforms early?',
    answer:
      'No. DelayPilot is an independent informational tool, not a law firm or claims agency; the EU 2026 reform, which applies from October 23, 2027, stays marked future_rule_not_active until then.',
  },
]
