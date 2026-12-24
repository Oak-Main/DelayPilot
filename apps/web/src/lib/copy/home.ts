/**
 * Homepage copy, in the `DIRECTIVE.md §18.3` section order. Owner: `ux-copy-steward`.
 *
 * Two sections of `§18.3` have no copy here and that is deliberate: pricing cards are Phase 8 and
 * no billing exists, and the affiliate module is disabled until a real agreement exists
 * (`DIRECTIVE.md §20`). Writing their copy now would be writing a promise the product cannot keep.
 *
 * EVERY SENTENCE IS TRUE OF THIS BUILD. No licensed provider is connected, no calibrated model is
 * deployed, no rule set is in force, there are no accounts and no monitoring. So this page
 * describes what DelayPilot DOES and, in the same breath, how it behaves when the data is not
 * there — which is the more useful half anyway, and the half most products hide.
 */

import { disclaimers } from './disclaimers.ts'
import { results } from './results.ts'

export const home = {
  /** `DIRECTIVE.md §7` Promise, verbatim. The `h1`. */
  promise: 'Stay ahead of flight disruptions.',

  /** `DIRECTIVE.md §7` Support, verbatim. */
  support:
    "Open your airline's flight tracker, work out a tight connection, and see the refund, care, and rebooking rules that may apply.",

  /** `DIRECTIVE.md §7` Trust line, verbatim, as three items. */
  trustLine: [
    'Source-linked status',
    'Versioned passenger-rights rules',
    'No booking code required',
  ],

  /** `DIRECTIVE.md §7` CTAs, verbatim. */
  ctas: {
    primary: 'Check your airline',
    secondary: 'See the demo',
  },

  hero: {
    heading: 'Stay ahead of flight disruptions.',
    intro:
      "Open your airline's flight tracker, work out a tight connection, and see the refund, care, and rebooking rules that may apply.",
    trustLineLabel: 'What that means here',
    /** ADR 0003 rule 6. Renders as the visible caption of the route-globe motif. */
    motifCaption: 'Illustrative route lines — not live traffic.',
  },

  /** The airline picker in the hero. */
  airlines: {
    heading: 'Check your airline',
    intro: 'DelayPilot has no live flight data. These links open the airline’s own status page.',
    fallback: 'If a page is down, use the airline app or the airport display.',
    faaLabel: 'FAA airport conditions',
  },

  /** `§18.3`: trust line and source/freshness explanation. */
  sources: {
    heading: 'Every value says where it came from',
    intro:
      'Flight information goes out of date while you are reading it. So each value on a DelayPilot screen carries one of six labels, the source it came from, and how old that source response is — from the provider adapter all the way to the pixel. These six are the whole vocabulary. There are no synonyms and none of them is dropped to make a screen look tidier.',
    /** Rendered beside the labels, because this is where flight data first appears. */
    disclaimer: disclaimers.flightData,
  },

  /** `§18.3`: interactive demo result. */
  demo: {
    heading: 'A complete result, end to end',
    intro:
      'This is the demonstration itinerary: two flights, one tightening connection, and the states a real disruption moves through. It is the same interface a live itinerary uses, with fixture data behind it.',
    previewHeading: 'See what a full disruption report looks like',
    previewIntro:
      'The demonstration follows two made-up flights and one tightening connection, from the first delay to the rebooking. It shows the status cards, the connection timing, the rights estimate and the alerts side by side, with a label on every value. Nothing in it is a live flight.',
    /** The banner text lives in `cockpit.demoBanner`; the caption is `results.demo`. */
    caption: results.demo,
  },

  /** `§18.3`: passenger-rights comparison. The four cards live in `lib/aeo/content.ts`. */
  rights: {
    heading: 'What may apply to your trip',
    intro:
      'Passenger-rights rules depend on where you fly, which airline operates the flight, how late you arrive and what caused it. These four summaries cover the rules in force today. Each one links to an official source. Airlines initially handle claims, and an unresolved dispute can go to a regulator, an alternative dispute resolution body, or a court, depending on the country.',
    compareLabel: 'Compare all four in one table',
    /** `DIRECTIVE.md §26` Rights article. Renders beside the cards. */
    disclaimer: disclaimers.rightsArticle,
  },

  /** `§18.3`: monitoring / alert demonstration. */
  monitoring: {
    heading: 'What an alert looks like',
    intro:
      'Alerts climb one rung at a time and stop at the top of the ladder, not above it. The tone goes from informative to attentive to directive to closing, and never to panic — urgency the data does not support is noise the fourth time it arrives.',
    severities: [
      {
        severity: 'info',
        label: 'Info',
        body: 'Something changed that is worth knowing: a schedule detail, a gate, a terminal.',
      },
      {
        severity: 'watch',
        label: 'Watch',
        body: 'A meaningful delay, or connection slack that is shrinking toward the required transfer time.',
      },
      {
        severity: 'urgent',
        label: 'Urgent',
        body: 'A cancellation, a diversion, a likely missed connection, a major schedule change, or a rights or action step that is time-limited.',
      },
      {
        severity: 'resolved',
        label: 'Resolved',
        body: 'The situation the earlier alerts described has ended, and the message says how it ended.',
      },
    ],
    contents:
      'Every message carries the flight and the date, what changed, how fresh the source was, the next useful step, and a link back. None carries anything from your ticket, your full email address, payment details, or a legal guarantee.',
    notConnected:
      'Monitoring is not connected in this deployment, so no alert is sent today. The ladder above is the contract the alerts are written against.',
  },

  /** `§18.3`: source and methodology strip. */
  methodologyStrip: {
    heading: 'How this works, in detail',
    intro:
      'DelayPilot documents every provenance rule, connection-slack formula, regulatory source record, and privacy boundary in plain public specifications rather than marketing slogans. Each page below explains how values are labeled, what data is connected today, and how unknown states fail closed.',
    links: {
      '/methodology/': 'Methodology',
      '/data-sources/': 'Data sources',
      '/about/': 'About DelayPilot',
      '/accessibility/': 'Accessibility',
    },
  },

  /**
   * `§18.3`: selected guides.
   *
   * NO RANKING OF SITUATIONS BY COST. The intro read "the situations that cost travelers the most
   * money" — a ranking over a population DelayPilot has never measured, which is the superlative
   * clause of `DIRECTIVE.md §7` and `docs/EDITORIAL_POLICY.md §7.1`: an unmeasured superlative is a
   * statistic with the number taken out. The S3 copy review raised exactly this class against the
   * content tree as F-14 and 61 lines were reworded there; the re-check found the same claim still
   * standing in this module, which is the tree the finding came from. It now says what the guides
   * are about — decisions with money attached — and asserts no order among them.
   */
  guidesStrip: {
    heading: 'Guides',
    intro:
      'Short, plain guides for the decisions you may face at the gate: what to ask the airline for, what to keep, how much time a transfer really needs, and what a holiday waiver covers. Every guide shows the date it was last reviewed and links to the sources behind it.',
    readMore: 'Read the guide',
    allLabel: 'See all guides',
  },
} as const
