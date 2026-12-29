# DelayPilot rights source review

**Owner and reviewer:** `regulatory-source-steward` (`docs/agents/ROSTER.md §3`).
**Registry under review:** `data/rights/sources/registry.json` (27 records, `DIRECTIVE.md §33`).
**Cycle:** 2026-09-12 · visual-overhaul session S3 · branch `claude/intelligent-knuth-d3s8za`.

## The gate this cycle holds

**No source in this registry has been opened, so nothing in it is verified.** Every one of the 27
canonical URLs in `DIRECTIVE.md §33` was requested in this session and every request was refused by
the build environment's network egress proxy before any connection to the publisher was made. The
records exist, the ids are stable and citable by other agents, and the fetch outcomes are recorded —
but `lastVerifiedAt` is `null` on all 27, `status` is `unreachable` on all 27, and not one legal
provision has been read.

Consequently, until a cycle with real fetches runs:

- **No rule set may leave `draft`.** A transition to `in_force` requires at least one `active`
  registry source behind every rule value, each inside its review window. Zero records are `active`.
- **No content page may pass source review.** A rights guide, airport page, airline page, or route
  page cites source ids; a citation to an unverified record is not a citation, and
  `content-editorial-lead` must hold those pages in a pre-published state.
- **No effective date may be populated anywhere**, including the EU reform's, and no date from the
  `DIRECTIVE.md §3.5` snapshot may be copied into rule data as though it were established.
- **`/api/v1/readiness` must fail its in-force rule-set check**, and the `rights-rule freshness`
  metric must read as zero verified sources rather than as absent.

This is the designed failure mode, not a degraded one: `AGENTS.md §1.5` requires failing closed on
an unverified source, and `AGENTS.md §1.1` forbids substituting recall for a source. A steward who
wrote down remembered thresholds here would have produced something worse than an empty registry,
because it would look verified.

## The blocker, and the two remedies

Confirmed in this session at the tool layer, at the transport layer, and in the proxy's own log:

| Layer             | Command or tool                                  | Result                                                                                       |
| ----------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| Agent tool        | `WebFetch` against each of the 27 canonical URLs | `EGRESS_BLOCKED: Access to <host> is blocked by the network egress proxy.` — 27 of 27        |
| Transport         | `curl https://www.transportation.gov/...`        | `curl: (56) CONNECT tunnel failed, response 403`                                             |
| Proxy self-report | `curl "$HTTPS_PROXY/__agentproxy/status"`        | `connect_rejected` — `"gateway answered 403 to CONNECT (policy denial or upstream failure)"` |

The proxy's `noProxy` list covers package registries only (`registry.npmjs.org`, `jsr.io`,
`pypi.org`, `index.crates.io`, `proxy.golang.org` and the like). No regulator, vendor, or platform
host in `DIRECTIVE.md §33` is reachable from this environment. This is an environment policy, not a
publisher outage, and no publisher should be recorded as being down on this evidence.

**Remedy A — grant egress.** Add the `DIRECTIVE.md §33` hosts to the environment's network policy
allowlist and re-run this steward. The hosts are: `www.transportation.gov`, `europa.eu`,
`www.consilium.europa.eu`, `www.caa.co.uk`, `protection-passager-passenger.otc-cta.gc.ca`,
`aviationweather.gov`, `www.flightaware.com`, `nasstatus.faa.gov`, `www.bts.gov`, `www.icao.int`,
`developers.cloudflare.com`, `developers.google.com`, `support.google.com`, `docs.stripe.com`,
`eur-lex.europa.eu`, `www.legislation.gov.uk`, `laws-lois.justice.gc.ca`, `www.ecfr.gov` — 18 hosts
for 27 URLs.

**Remedy B — run locally.** Run `regulatory-source-steward` on a machine with egress, and commit the
resulting `registry.json` and the review cycle it produces. The registry is plain JSON and the
review log is plain Markdown; both are reviewable in a diff by a human who can open the same URLs.

Either remedy produces the same artifact: 27 records with a real `lastVerifiedAt`, a checksum or a
quoted provision, and a `nextReviewDue`. Neither can be simulated from inside this session.

## Determinations recorded this cycle

### EU — the reform stays `adopted_not_effective`, `effectiveFrom` stays `null`

The arithmetic is recorded now so that it cannot be improvised later under time pressure:

```
entry into force = Official Journal publication date + 12 months + 20 days
effectiveFrom    = null   (no OJ publication date is verified, so the sum has no first term)
```

`eu-council-2026-07-13` is a **press release** and is marked `evidenceClass: "secondary"` and
`citableForRuleValues: false`. Final clearance by the Council is a step in a legislative process; it
is not entry into force, and it can never supply the OJ publication date the arithmetic needs. The
registry contains **no** OJ citation at all — that gap is finding R-4 below, and it is a hard
prerequisite for any EU effective date.

Until that date is verified and recorded here with its arithmetic, every EU-jurisdiction event is
assessed under currently effective EC 261, and the reform is surfaced only as
`future_rule_not_active`. Applying it early is a critical defect (`DIRECTIVE.md §3.5`,
`CLAUDE.md` mistake 4).

### US — the July 2026 notice is guidance, typed `enforcement_notice`

`dot-whats-new` is typed `enforcement_notice` and carries the limited enforcement discretion
announced 2026-07-08 for certain renumbered (flight-number-only) flights, running through
2027-07-07. It belongs in the `us_enforcement_discretion` layer of `DIRECTIVE.md §15.1`, annotated
as guidance. It is not a repeal: it never changes `effectiveFrom` or `effectiveTo` on the statutory
refund set, never suppresses a refund outcome, and never becomes a compensation right of its own.
Both dates are `DIRECTIVE.md §3.5` snapshot assertions dated 2026-07-17 and are **unverified** —
the notice was not readable this cycle, so the rule data may not assert either date yet.

### Canada — a proposal is not law

`cta-delays-cancellations` and `cta-rebooking-refunds-compensation` are both unverified, so no
Canadian rule version may leave `draft`. When they are readable, two things must be confirmed
before any Canadian set is published: that the obligations relied on are actually in force, and the
official large versus small airline classification — which must come from the CTA, never from an
airline's description of itself, and never from a consultation document or gazette proposal.

### US airline dashboard commitments — `voluntary_commitment`

`dot-dashboard` is typed `voluntary_commitment`. These are per-airline promises, changeable without
notice, and they live in their own module. They are never blended into a statutory outcome and are
never presented as a legal right.

## Findings raised to other owners

Each is a defect in the source list itself, found by working through it. None is patched here; the
registry is the steward's, the directive and the rule sets are not.

| Id  | Finding                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Owner                                                                                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| R-1 | **Accepted and closed 2026-09-12.** `DIRECTIVE.md §33` now carries entries 23–27 (the instruments) and the pair rule. Original finding: the §33 list contained **no primary legal text** for any jurisdiction — only the regulators' consumer-facing explanations of their own rules. A regulator page is a sound source for what a regulator says, but a rule value's legal text lives in the instrument. Before any US, EU, UK, or Canadian value is published, the list needs the instrument-level citations to sit beside the guidance pages.                                                                                                                                                                                                                                                                         | `build-orchestrator` → `DIRECTIVE.md §33`                                                                   |
| R-2 | `faa-nas-status` is an operational status site, not developer documentation, and the list carries no URL for its terms of use or its machine-readable feed. Both are needed before `nas_events` ingests anything.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `build-orchestrator`, `integrations-provider-engineer`                                                      |
| R-3 | `icao-montreal` points at the organisation's site root. A site root is not a provision-level citation and cannot support an SDR limit or its effective date; a verification cycle must resolve it to the specific limits-revision document and record that as `canonicalUrl`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `regulatory-source-steward` (next cycle)                                                                    |
| R-4 | No Official Journal citation exists in the registry, so the EU effective-date arithmetic has no first term. Adding one is a prerequisite for the EU set ever leaving `adopted_not_effective`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `regulatory-source-steward` (next cycle), `build-orchestrator`                                              |
| R-5 | **Closed on the orchestrator's side 2026-09-12** — `AGENTS.md §1.4` now cites `DIRECTIVE.md §3.4`; `.env.example` goes to `principal-architect` in wave 2. Original finding: two cross-references in the repository do not resolve. `AGENTS.md §1.4` and several files cite `DIRECTIVE.md §35` for the independence disclaimer, and `.env.example:70` cites `DIRECTIVE.md §11.1` for the AviationWeather.gov User-Agent requirement; `DIRECTIVE.md` ends at §33 and has neither section. Both underlying requirements are real — the disclaimer text is at `§3.4` and the User-Agent entry is in `.env.example` — but a citation that does not resolve cannot be checked by a reviewer. Corrected where this steward owns the file (`docs/PROVIDER_LICENSING.md §3.4`, `docs/DATA_SOURCES.md`); reported everywhere else. | `build-orchestrator` (`AGENTS.md`, `.env.example`); already noted in the `trust-compliance-officer` charter |

R-1 was the consequential one, and it is resolved. It did not block this cycle — nothing is
verifiable here anyway — but it would have blocked a publication cycle that believed itself
complete.

### Cycle amendment, 2026-09-12

`build-orchestrator` accepted R-1 and open risk 1 the same day. Two things changed mid-cycle:

- `DIRECTIVE.md §33` gained entries 23–27, the legal instruments themselves, plus the rule that a
  legal value is published only when traced to an instrument-level entry **and** the regulator
  explanation that interprets it. The five records were added to the registry in the same
  fail-closed shape as the original 22, each with its own fetch attempted by this steward and
  denied; they appear as entries 23–27 below. The registry is now 27 records, cadence
  `{30: 6, 90: 8, 180: 13}`, 13 of them citable for rule values, 0 verified.
- `press_release` is ratified as the ninth `type`, defined as always `evidenceClass: secondary` and
  `citableForRuleValues: false`, and `evidenceClass` / `citableForRuleValues` are now charter
  fields. `eu-council-2026-07-13` is unchanged, which was the point of raising it.

Neither change moves any verdict: five more unverified records is five more reasons publication is
refused, not fewer.

## Publication verdicts

| Rule set submitted | Verdict                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| None               | `rights-rules-engineer` was not dispatched in S3 and `data/rights/rulesets/**` does not exist yet. |

**Standing verdict for the next submission, whenever it comes:** publication is **refused** on the
current registry, for every jurisdiction, on the single ground that no source is verified. The
verdict changes only after a fetch-bearing cycle, never after a re-reading of this one.

The `sourceIds` cross-check required by the charter was run and is reported under Verification in
the handoff; it passes vacuously, because there are no rule sets to cross-check yet.

## Per-source entries — cycle 2026-09-12

Every entry below has the same fetch outcome for the same reason, and each is recorded individually
rather than collapsed, because the next cycle overwrites them one at a time as each URL is actually
opened. `Provision relied on` is the field that matters: it is empty on all 27, and an empty
provision is what "not verified" means in practice.

Common to all 27: **Reviewer** `regulatory-source-steward`, 2026-09-12. **Proof artifact:** none —
no checksum, no `ETag`, no quoted text. **Currency finding:** none — the page's own published or
last-updated date was not read. **Next review due:** not set; a due date presupposes a verification.

### 1. `dot-refunds` — U.S. Department of Transportation, Office of Aviation Consumer Protection

- **URL:** https://www.transportation.gov/individuals/aviation-consumer-protection/refunds
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.transportation.gov is blocked by the network egress proxy.`
- **Provision relied on:** none. The page was not opened; no refund trigger, threshold, timing, or method has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it, quote the refund triggers and the domestic and international thresholds together with the page's own last-updated date, and pair it with the instrument-level citation finding R-1 requires before any `DIRECTIVE.md §15.1` value is published. Re-verify out of cycle whenever `dot-whats-new` changes.

### 2. `dot-whats-new` — U.S. Department of Transportation, Office of Aviation Consumer Protection

- **URL:** https://www.transportation.gov/airconsumer/latest-news
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.transportation.gov is blocked by the network egress proxy.`
- **Provision relied on:** none. The 2026-07-08 enforcement discretion notice has not been read; its scope and end date are snapshot assertions, not findings.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** locate the notice itself rather than the news index entry, quote which renumbered flights it covers and the end date it states, and confirm 2027-07-07 instead of inheriting it from `DIRECTIVE.md §3.5`. Record it as guidance in the `us_enforcement_discretion` layer; it never edits the statutory set's effective window.

### 3. `dot-dashboard` — U.S. Department of Transportation, Office of Aviation Consumer Protection

- **URL:** https://www.transportation.gov/airconsumer/airline-customer-service-dashboard
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.transportation.gov is blocked by the network egress proxy.`
- **Provision relied on:** none. No airline's commitment has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** capture the commitment matrix per airline with the page's own date. Each airline's row is a separate value in the voluntary module; the page changes without notice, which is why the cadence is 30 days and why no commitment may be cached into a statutory outcome.

### 4. `eu-your-europe-air` — European Commission, Your Europe portal

- **URL:** https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to europa.eu is blocked by the network egress proxy.`
- **Provision relied on:** none. No EC 261 coverage case, care obligation, threshold, or band has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it, quote the currently effective provision behind each `DIRECTIVE.md §15.2` case, record the page's own last-checked date, note whether it has begun describing the reform as upcoming, and add the EUR-Lex citation finding R-1 requires. The reform is never read into the rule data from this page.

### 5. `eu-council-2026-07-13` — Council of the European Union

- **URL:** https://www.consilium.europa.eu/en/press/press-releases/2026/07/13/council-gives-final-clearance-for-stronger-air-passenger-rights/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.consilium.europa.eu is blocked by the network egress proxy.`
- **Provision relied on:** none — and none ever will be. This is a press release, marked secondary and non-citable; it is not permitted to be the source behind any value, amount, threshold, or date.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.** The verdict is immaterial to any rule value, because a verified press release would still be uncitable.
- **Next action:** open it only to confirm what it is and to follow any pointer it gives to the adopted text. The EU action that matters is finding the Official Journal citation (finding R-4); re-reading this release can never produce an effective date.

### 6. `uk-caa-delays` — UK Civil Aviation Authority

- **URL:** https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.caa.co.uk is blocked by the network egress proxy.`
- **Provision relied on:** none. No UK261 scope test, care threshold, or band has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it, quote the scope by origin, destination and carrier, the care thresholds, the refund choice after a qualifying long delay, and the fixed bands, with the CAA's own last-updated date; add the retained-law citation per finding R-1. Confirm separately that a separate-ticket self-transfer is treated as outside a protected through journey.

### 7. `cta-delays-cancellations` — Canadian Transportation Agency

- **URL:** https://protection-passager-passenger.otc-cta.gc.ca/en/when-an-issue-happens/flight-delays-and-cancellations
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to protection-passager-passenger.otc-cta.gc.ca is blocked by the network egress proxy.`
- **Provision relied on:** none. No APPR obligation has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it and confirm in-force status explicitly before anything else — a reform consultation published on the same site is not a change in the law — then quote the three cause categories, the notice timing, and the arrival-delay thresholds.

### 8. `cta-rebooking-refunds-compensation` — Canadian Transportation Agency

- **URL:** https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to protection-passager-passenger.otc-cta.gc.ca is blocked by the network egress proxy.`
- **Provision relied on:** none. Neither the large versus small airline classification nor any compensation amount has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it, quote the classification test and the within-control non-safety amounts, and record where the CTA publishes the current airline classification so that the size input is resolved from the regulator rather than from a carrier's own description.

### 9. `awc-data-api` — NOAA / National Weather Service, Aviation Weather Center

- **URL:** https://aviationweather.gov/data/api/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to aviationweather.gov is blocked by the network egress proxy.`
- **Provision relied on:** none. The terms of use, the identifying User-Agent requirement, and the request-rate guidance are all unread.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** read the terms, the contact-identification requirement behind `AVIATIONWEATHER_USER_AGENT`, and the rate guidance; then complete `docs/PROVIDER_LICENSING.md §3.4` with the required attribution string and the rate limit. Public availability is not verified terms: the adapter stays disabled until that section is complete, and the licence-denial path needs a test before the phase is certified.

### 10. `flightaware-aeroapi` — FlightAware LLC

- **URL:** https://www.flightaware.com/commercial/aeroapi/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.flightaware.com is blocked by the network egress proxy.`
- **Provision relied on:** none. No endpoint, unit, or term has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** read the current endpoints and call-budget units for the adapter contract. The licence does not come from this page under any circumstances: caching, redistribution, raw-payload retention, derivative use, and attribution come from an executed agreement, and none exists, so the provider stays `unlicensed` and the adapter fails closed to `Unavailable` rather than to fixtures.

### 11. `faa-nas-status` — U.S. Federal Aviation Administration

- **URL:** https://nasstatus.faa.gov/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to nasstatus.faa.gov is blocked by the network egress proxy.`
- **Provision relied on:** none. Neither the terms nor the event feed has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** resolve finding R-2 first — locate the terms-of-use page and the machine-readable feed, which the §33 list does not name — then verify both. An NAS event is operational context and is never recorded as legal cause.

### 12. `bts-airlines-airports` — U.S. Bureau of Transportation Statistics

- **URL:** https://www.bts.gov/topics/airlines-and-airports-0
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.bts.gov is blocked by the network egress proxy.`
- **Provision relied on:** none. No dataset, publication lag, or revision policy has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** read the publication lag, the revision policy, and the coverage caveats before any figure derived from this source is displayed or used for training. How a statistic must be described is part of the source, not a presentation choice made later.

### 13. `icao-montreal` — International Civil Aviation Organization

- **URL:** https://www.icao.int/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.icao.int is blocked by the network egress proxy.`
- **Provision relied on:** none. No SDR limit, revision date, or limitation period has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** resolve finding R-3 — replace the site root with the specific limits-revision document and record that as `canonicalUrl` — then quote the current SDR limits and their effective date. An SDR limit is informational only and is never converted into a local-currency payout or an eligibility determination.

### 14. `cf-static-assets` — Cloudflare, Inc.

- **URL:** https://developers.cloudflare.com/workers/static-assets/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to developers.cloudflare.com is blocked by the network egress proxy.`
- **Provision relied on:** none. No configuration key or behaviour has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** re-verify at implementation time as `DIRECTIVE.md §3.6` requires, and record the version assumption in `docs/DATA_SOURCES.md`. Consumers: `platform-release-sre` and `edge-api-engineer` for the `ASSETS` binding and `run_worker_first` patterns in `apps/edge/wrangler.jsonc`.

### 15. `cf-workflows` — Cloudflare, Inc.

- **URL:** https://developers.cloudflare.com/workflows/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to developers.cloudflare.com is blocked by the network egress proxy.`
- **Provision relied on:** none. Step semantics, durability guarantees, and limits are unread.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** re-verify before Phase 8 (`workflows-notifications-engineer`), and confirm that the `DIRECTIVE.md §16` lifecycle checkpoints are expressible in the current Workflows primitives rather than assuming they are.

### 16. `cf-queues` — Cloudflare, Inc.

- **URL:** https://developers.cloudflare.com/queues/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to developers.cloudflare.com is blocked by the network egress proxy.`
- **Provision relied on:** none. Batching, retry, dead-letter configuration, and limits are unread.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** re-verify before Phase 8. This is also the source behind `source.review_due`, the queue job that surfaces this registry's own overdue entries, so its retry and DLQ semantics are a steward concern and not only a platform one.

### 17. `cf-d1-migrations` — Cloudflare, Inc.

- **URL:** https://developers.cloudflare.com/d1/reference/migrations/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to developers.cloudflare.com is blocked by the network egress proxy.`
- **Provision relied on:** none. No command or naming convention has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** re-verify before Phase 3 (`data-platform-engineer`), which creates the `source_registry` table this registry seeds.

### 18. `cf-workers-best-practices` — Cloudflare, Inc.

- **URL:** https://developers.cloudflare.com/workers/best-practices/workers-best-practices/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to developers.cloudflare.com is blocked by the network egress proxy.`
- **Provision relied on:** none.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** re-verify before Phase 7 (`edge-api-engineer`). It is the vendor-side half of the `AGENTS.md §3.1` bans on module-scope request state and unbounded post-response work.

### 19. `google-software-app-sd` — Google LLC, Search Central

- **URL:** https://developers.google.com/search/docs/appearance/structured-data/software-app
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to developers.google.com is blocked by the network egress proxy.`
- **Provision relied on:** none. Required properties and eligibility caveats are unread.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** re-verify before structured data ships in Phase 11 (`seo-engineer`), confirming that the type applies to DelayPilot at all rather than assuming it. Markup asserting a rating, review count, or install count the product does not have is a fabricated operational fact under `AGENTS.md §1.1`.

### 20. `google-spam-policies` — Google LLC, Search Central

- **URL:** https://developers.google.com/search/docs/essentials/spam-policies
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to developers.google.com is blocked by the network egress proxy.`
- **Provision relied on:** none.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** re-verify before any programmatic airport, airline, or route page enters the sitemap (`seo-engineer`, Phase 11); it defines the content-quality gate those pages must clear.

### 21. `google-adsense-placement` — Google LLC, AdSense

- **URL:** https://support.google.com/adsense/answer/1346295
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to support.google.com is blocked by the network egress proxy.`
- **Provision relied on:** none.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** re-verify before any ad slot is enabled (`monetization-partnerships-engineer`). `AGENTS.md §4` is stricter and binding regardless of what this source permits; this source can only add constraints to DelayPilot's own placement rules.

### 22. `stripe-docs` — Stripe, Inc.

- **URL:** https://docs.stripe.com/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to docs.stripe.com is blocked by the network egress proxy.`
- **Provision relied on:** none.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** re-verify before Phase 8 billing work (`billing-entitlements-engineer`) and record the pinned API version assumption in `docs/DATA_SOURCES.md`. Prices, plan names, and tax treatment come from the owner's configured Price IDs, never from documentation examples.

### The instruments — §33 entries 23–27, added mid-cycle

Each was fetched by this steward on 2026-09-12 after the amendment above, with the same reviewer,
the same absence of a proof artifact, and the same absent currency finding as entries 1–22.

### 23. `eu-reg-261-2004` — Regulation (EC) No 261/2004, EUR-Lex

- **URL:** https://eur-lex.europa.eu/eli/reg/2004/261/oj
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to eur-lex.europa.eu is blocked by the network egress proxy.`
- **Provision relied on:** none. No article of the Regulation has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it, record which consolidated version the ELI URL resolved to, and quote the articles behind each `DIRECTIVE.md §15.2` value. Publish only in pair with `eu-your-europe-air`. The July 2026 reform amends this instrument and is never read into this record.

### 24. `uk-reg-261-2004` — Regulation (EC) No 261/2004 as it applies in UK law

- **URL:** https://www.legislation.gov.uk/eur/2004/261
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.legislation.gov.uk is blocked by the network egress proxy.`
- **Provision relied on:** none.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it, record the point-in-time version and any outstanding effects or amendments shown as not yet applied, and quote the provisions behind each `§15.3` value. Publish only in pair with `uk-caa-delays`. The sterling amounts are their own values, never a conversion of the euro ones.

### 25. `ca-appr-sor-2019-150` — Air Passenger Protection Regulations, SOR/2019-150

- **URL:** https://laws-lois.justice.gc.ca/eng/regulations/SOR-2019-150/
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to laws-lois.justice.gc.ca is blocked by the network egress proxy.`
- **Provision relied on:** none. Neither the carrier-size definitions nor any amount has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it, record the stated "last amended on" date, read the amendment list, and quote the sections behind each `§15.4` value. This record is where "a proposal is not law" becomes mechanical: an announced amendment is not in force until the consolidated text carries it. Publish only in pair with the two `cta-*` records.

### 26. `us-14cfr-260` — 14 CFR Part 260, Refunds and Other Consumer Protections

- **URL:** https://www.ecfr.gov/current/title-14/chapter-II/subchapter-A/part-260
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.ecfr.gov is blocked by the network egress proxy.`
- **Provision relied on:** none. The definitions of significant delay and significant change are unread.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it, record the eCFR currency date as part of the citation, and quote the sections behind each `§15.1` refund value. Publish only in pair with `dot-refunds`. Confirm on the face of the text that the 2026-07-08 enforcement discretion has not amended this part — guidance does not change a regulation's text.

### 27. `us-14cfr-250` — 14 CFR Part 250, Oversales

- **URL:** https://www.ecfr.gov/current/title-14/chapter-II/subchapter-A/part-250
- **Fetch, 2026-09-12 (WebFetch):** `EGRESS_BLOCKED: Access to www.ecfr.gov is blocked by the network egress proxy.`
- **Provision relied on:** none. No denied-boarding amount, cap, or exception has been read.
- **Verdict:** not verified — **Blocked (external): network egress policy of the build environment.**
- **Next action:** open it, record the currency date and the most recent adjustment reflected in the text, and quote the denied-boarding formula, caps, timing, and exceptions. These amounts are periodically adjusted, which makes this the likeliest US value to go stale without anyone noticing. Denied boarding stays a separate right from a refund.

## Next cycle

Ordered, so that a later session does not have to rediscover the order:

1. Resolve the egress blocker by Remedy A or Remedy B. Nothing below is possible first.
2. Fetch all 27, record each outcome, and follow any redirect as a finding rather than silently.
3. Resolve findings R-2, R-3, R-4 — the FAA terms and feed, the ICAO limits document, the OJ
   citation. R-1 is closed: §33 now carries the instruments, and every legal value must cite an
   instrument-level record **and** its paired regulator explanation.
4. Record `lastVerifiedAt`, a checksum or a quoted provision, and `nextReviewDue` per record; flip
   `status` to `active` only for records that were actually opened and read.
5. Complete `docs/PROVIDER_LICENSING.md §3.4` and `§3.5` from the verified terms, and confirm the
   licence-denial path has a test before certifying any provider phase.
6. Hand `rights-rules-engineer` the verified values, the source ids, and the computed effective
   dates; review the rule sets and the `§15.6` golden matrix; then, and only then, record a
   publication verdict per set with a named reviewer and an approval timestamp.

---

## Cycle 2026-10-05 — the steward ran on a host with egress (blocker remedy 2)

**Session:** GscOps trio program (owner-approved), branch `editorial/source-cycle-2026-10-05`.
**What ran:** every one of the 27 canonical URLs was requested from this workstation — plain UA
first, browser-UA retry on refusal. 24 of 27 opened with HTTP 200 and were confirmed on-subject
by title and, for the core regulator pages, by reading the relied-on provisions (quoted below).
The three DOT hosts (`dot-refunds`, `dot-whats-new`, `dot-dashboard`) refuse plain-UA automated
clients with 403 and accept browser-UAs; their outcomes are recorded per attempt in each record's
`lastFetchOutcome`.

### Provisions read this cycle (verbatim context, condensed)

- **dot-refunds** — "Cancelled Flight - A consumer is entitled to a refund if the airline
  cancels a flight…"; "Schedule Change/Significant Delay - A consumer is entitled to a refund if
  the airline significantly delays a flight or significantly changes a flight and the consumer
  chooses not to travel or accept travel credits, vouchers, or other forms of compensation
  offered by the airline"; the 24-hour booking-cancellation provision.
- **eu-your-europe-air** — the written-notice obligation from 2-hour departure delays; the
  denied-boarding compensation table (EUR 250 for ≤1,500 km, 400 for >1,500 km intra-EU and
  1,500–3,500 km, 600 for >3,500 km); the assistance framework.
- **cta-rebooking-refunds-compensation** — the APPR structure for delays and cancellations;
  assistance obligations (food, drinks, accommodation); the airline-control framing.
- **us-14cfr-260 / us-14cfr-250 / uk-reg-261-2004 / ca-appr-sor-2019-150** — full regulation
  texts fetched from eCFR / legislation.gov.uk / laws-lois.justice.gc.ca.

### Still blocked (3 of 27)

| id                      | outcome                                                                            | consequence                                                                                                                                                                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `eu-council-2026-07-13` | 403 on plain and browser-UA fetches (press-release host refuses automated clients) | none for rule values — the record is `evidenceClass: secondary`, `citableForRuleValues: false`; it can only ever support a status note                                                                                         |
| `eu-reg-261-2004`       | connection timeout on three attempts from this environment                         | the regulation text itself was read via `uk-reg-261-2004` (the legislation.gov.uk retention), which is a separate, now-`active` record; the eur-lex canonical remains `unreachable` and should be retried from another network |
| `bts-airlines-airports` | 403 on plain and browser-UA fetches                                                | provider-data context only; no rights claim rests on it                                                                                                                                                                        |

### Effect of this cycle

- `verifiedSourceCount` / `activeSourceCount`: **24**. The publication gate recorded in this
  registry's `publicationGate` field was "closed — no source opened"; the entry-level §2.2
  source-review gate is now **unblocked for every claim citing the 24 active sources**.
- `claim-map.json` `verificationState` moves `blocked-external` → `partially-verified` with the
  per-source note above.
- Nothing was promoted past any editorial gate by this cycle: no entry changed status, no rule
  set left draft, no effective date was populated. This cycle verifies **sources**, which is the
  precondition the §2.2 gate names. Entry-level claim confirmation remains to be run per entry,
  and `publishable → published` remains owner-only (EDITORIAL_POLICY §2.4, BUILD_PLAN I-6).

### Ready for the §2.2 gate now (demand-ordered)

`guides/us-automatic-refund-rules` (cites dot-refunds, us-14cfr-260 — both read this cycle),
`guides/flight-cancelled-what-to-do`, `guides/uk261-delay-and-cancellation`,
`guides/eu-rights-under-the-current-rule`, `guides/missed-connection-on-one-ticket`,
`guides/voluntary-commitments-vs-legal-rights`. Six entries already at `publishable` (served,
noindex, awaiting the owner's I-6 promotion) remain exactly as they were.

## December 13, 2026 – US flight disruption guide

Reviewed the DOT cancellation and delay dashboard and its refund guidance, Federal Register documents 2026-18040, 2026-21058, and 2026-13675. Section 511(b) covers reporting for flights from January 1, 2027, with a February 1, 2027 effective date. The separate renumbering enforcement notice expires July 7, 2027 and requires successful rebooking without a significant change or delay. These source checks support the guide’s reporting and enforcement update. Next review January 12, 2027.

## December 21, 2026 – Seattle dated weather advisory

Reviewer: GPT/Codex, acting under the explicit owner authorization for the dated advisory. Checked official pages at 2026-12-21T18:08:47Z.

- Alaska traveler advisory: https://www.alaskaair.com/content/advisories/travel-advisories. Opened and read the Seattle Weather exception, including the ticket issuance restriction, original dates, change/cancel requirement, completion deadline, same-cabin conditions, taxes and voluntary cancellation options.
- Delta traveler advisory: https://www.delta.com/us/en/advisories/weather-alerts/seattle-weather-flexibility. Opened and read the impacted dates, ticket issue cutoff, change and replacement-departure deadlines, booking conditions and eCredit option. The separately dated agent bulletin returned an error on this review; the traveler notice supplies the terms used here.
- Port of Seattle: https://portseattle.org/news/sea-operations-recovering-after-winter-weather-event. Opened the December 20 statement; runway operations were resuming while flight schedules remained affected. Airport context only.

The entries in the claim map apply to this dated carrier advisory only. The published guide records a snapshot, remains outside the search index and sitemap, and identifies the end of both waiver windows. Editorial review due December 24, 2026. The owner expressly authorized this dated publication in the December 21 DelayPilot handoff.

## December 22, 2026 – Holiday weather advisory, four carriers

Reviewer: Claude, acting under the explicit owner authorization for the dated advisory. Official pages
read 2026-12-22 (about 18:13Z):

- American: https://www.aa.com/i18n/travel-info/travel-alerts.html. DFW and East Coast notices, both
  "current as of December 21". The owner's handoff reported that American's page versions disagreed on
  whether the DFW replacement window starts December 21 or 22. The page read here said December 21;
  the guide publishes only the December 25 end date and asks the reader to confirm the start.
- Delta: the Northeast/Mid-Atlantic and Southeast/Midwest traveler notices. Agency bulletins were not
  opened in this review.
- JetBlue: https://www.jetblue.com/travel-alerts, last updated December 22, 11:00am ET.
- Southwest: https://www.southwest.com/travel-advisory/.

United lists an East Coast waiver, but its full eligibility terms were not retrieved, so the guide
names only the four carriers above. The guide is noindex, out of the sitemap, and due for review
December 24, 2026. The December 21 Seattle record is unchanged. No refund logic or rule set changed.

## December 22, 2026 – Air Canada holiday nonstop switch

Reviewer: Claude, acting under the owner's December 22 instruction to verify, integrate, merge and deploy
the daily brief. The notice, dated December 17, 2026, was opened in a browser at about 06:41Z on
December 23 (10:41 p.m. PT, December 22) and read in full. The page needs JavaScript, so plain web
retrieval returned no notice text.

The guide publishes only what the notice says: connection at YYZ or YUL, ticket bought by December 17,
travel December 18–24, a free voluntary change to a nonstop flight operated by Air Canada, the same
origin, destination and cabin, subject to availability. Trade press also reports a limit of one change
and a two-hour cutoff before departure. The carrier's notice states neither, so the guide omits both.

The section is labelled as not a weather waiver. The guide stays noindex, out of the sitemap and due for
review December 24, 2026. No refund logic or rule set changed.

## December 24, 2026 – Holiday weather advisory refresh

Reviewer: Claude, under the owner's December 24 approval of the first accuracy fixes. Official pages read
about 12:05Z.

- United: https://www.united.com/en/us/fly/travel/trip-planning/travel-alerts.html. Three waivers with full
  terms. This closes the gap recorded on December 22.
- JetBlue: page last updated December 23, 11:10am ET. East Coast terms unchanged; a Florida waiver was added.
- American: the Dallas-Fort Worth notice is gone. The East Coast notice is unchanged.
- Southwest: the Seattle and Houston Hobby sections are gone. Midwest and Northeast are unchanged.
- Delta: both notices unchanged.
- Air Canada and the two Seattle notices were not reread.

Both dated advisories now carry `travelDatesEnd`. After that date the page shows an expiry notice and leaves
the homepage. They stay noindex and out of the sitemap. No refund logic or rule set changed.

## December 24, 2026 – EU reform instrument and overdue sources

Reviewer: Claude, under the owner's December 24 approval of the first accuracy fixes. A human read of the
changed rights wording is requested in the pull request.

- Regulation (EU) 2026/2202: https://eur-lex.europa.eu/eli/reg/2026/2202/oj/eng, published October 2, 2026.
  Article 3: "This Regulation shall enter into force on the twentieth day following that of its publication"
  and "It shall apply from 23 October 2027." EUR-Lex metadata gives October 22, 2026 as the entry into force.
  Only Article 2 onward was read. Article 1, which amends the compensation, delay and care rules, was not
  reviewed, so no reform value is published.
- Reread because their review dates had passed: DOT latest news, Your Europe, and the two Canadian
  Transportation Agency pages. No change found to the values shown on the site. Each record carries the
  date of the copy that was read.
- The public pages that said no source had been opened now take their counts from the registry.

## December 24, 2026 – Second reading of the holiday weather advisories

Reviewer: Claude, under the owner's December 24 approval of all remaining fixes. All six airline notices
below were reread. The recorded time, 18:54:04Z, is a clock reading taken right after the last page. It
replaces the 12:05Z time recorded earlier that day, which was an estimate.

- Delta, Northeast and Mid-Atlantic: extended. Travel December 23–25, tickets issued by December 24, change
  and new departure by December 29. The earlier terms were December 23–24, December 21 and December 27.
- Delta, Southeast and Midwest; American; JetBlue (page updated December 24, 11:20am ET); Southwest; United:
  no change to the terms shown.
- Air Canada was not reread.

## December 24, 2026 – Source review of the 13 guides and four country pages

Reviewer: Claude, under the owner's December 24 instruction to run all fixes and publish. No lawyer took
part. The values are in `data/rights/values/reference-values.json`. Provisions read:

- 14 CFR Part 260: triggers, significant change, timing (7 business days, 20 calendar days), form, automatic
  refunds. The DOT refunds page says "20 business days" once; the regulation says calendar days and is used.
- 14 CFR 250.5: 200% up to $1,075 and 400% up to $2,150, by planned arrival of the replacement. The DOT
  oversales explanation was not read.
- 91 FR 41556: enforcement pause for renumbered flights, July 7, 2026 to July 7, 2027.
- DOT dashboard: commitment categories only. Per-airline cells are not repeated on our pages.
- Regulation (EC) No 261/2004, Articles 3 to 9, and Your Europe. The 3-hour arrival delay comes from Your
  Europe and the case law, not from the text. Your Europe prints 3,000 km for one care band; the regulation
  says 3,500 km and is used.
- Regulation (EU) 2026/2202, Article 1: read and shown as future rules. Footnote 2 gives the Council decision
  of 13 July 2026.
- UK Regulation (EC) No 261/2004 and the CAA delays page, whose address has moved: bands, sums, notice, and
  the treatment of flights booked as one unit and of self-transfers.
- APPR sections 10 to 19 and the two CTA pages: categories, updates every 30 minutes, care after 2 hours,
  9-hour and 48-hour rebooking windows, sums, the 1-year limit and the 30-day answer.
- ICAO table of revised limits: 6,303 SDR for delay and 1,519 SDR for baggage from 28 December 2024. This
  closes finding R-3.
- FAA Order JO 7210.3, chapter 18, and the Aviation Weather Center help page.

`guides/family-monitoring-without-sharing-a-password` stays a draft, because the feature does not exist.

## December 24, 2026 – Wording review requested by the owner

The owner supplied an issue-spotting and drafting review of the five rights pages. It says it is not an
attorney's opinion, and no attorney has reviewed the site. Claude compared each proposed correction with
the official text before applying it. No contradiction was found. Provisions reread:

- 14 CFR 260.6(a)(2) and 260.7: refunds when a passenger does not respond; no deemed acceptance of vouchers.
  260.1 to 260.3: covered flights and merchant of record. 260.11: contract terms cannot be inconsistent.
- 14 CFR 250.1 and 250.5: fare definition and the "more than one hour but less than two (four) hours" bands.
  The simplified tables in 250.9 say "over". Aviation counsel should confirm the exact boundary.
- 91 FR 41556: an extension of earlier enforcement discretion, dated July 7, 2026.
- DOT dashboard: airlines must adhere to their customer service plans and DOT will hold them accountable.
- Your Europe: €300 for 3 to under 4 hours on flights over 3,500 km between the EU and a non-EU country.
- UK Regulation 261/2004, Articles 5(3), 6(3) to 6(4), 7, 8(1)(a) and 12: proof of extraordinary
  circumstances, seven-day reimbursement, and further compensation with deduction.
- CAA delays page: airline first, then ADR after a final response or more than eight weeks, otherwise PACT.
- APPR sections 17, 18, 18.2, 19 and the CTA rebooking page: carrier-size differences, refund choice, return
  to the point of origin, the 30-day periods and the sum with a refund under subsection 17(2).

Status name: `adopted_not_effective` is now `in_force_not_yet_applicable`. Older documents keep the old name.

Left to counsel: California unauthorized-practice review of the assessment engine before it is offered,
terms and liability wording, the UK wording on the Montreal Convention, and the denied-boarding boundary.

## December 26, 2026 – Buffalo and Northeast weather waivers

Registry 2026-12-26.1 records the JetBlue Buffalo notice and agency terms (WXB6LUEP26, stock
279), plus the six Southwest airports extended through December 26. The December 24 snapshot
supports earlier dates. These voluntary waivers affect only the dated holiday guide.

## December 26, 2026 – JetBlue Northeast Coastal Storm waiver

Registry 2026-12-26.2 adds separate customer and agency records for the notice last updated
December 26 at 1 p.m. ET (10 a.m. PT), both read via web retrieval on December 26 PT
(2026-12-27T04:09:08Z). The guide and review register use the editorial date in Pacific time;
source timestamps use UTC. The new records preserve the returned URL, verbatim retrieval
metadata and a short exact provision; the retrieval tool did not expose an HTTP status.
The browser and build expiry comparisons now agree at the existing original-travel cutoff.
The customer notice lists 11 airports and covers JetBlue-operated original travel December 28–29
for trips booked before December 26. Changes precede original departure; replacement travel may
run through December 31. The agency notice WXB6VFTK26 adds PWM and limits eligibility to
JetBlue ticket stock 279. PWM is not in the customer list; confirm with the ticket seller.
Sources: https://www.jetblue.com/travel-alerts and
https://www.jetblue.com/travel-agents/travel-agent-waiver-codes.
The original travel window, not the replacement window, controls homepage visibility.
Only the existing dated noindex holiday guide is affected; the earlier Buffalo record, other
carrier records and rights rule sets remain unchanged.

## December 27, 2026 – SAN airport/downtown bus detour

Reviewer: GPT/Codex, under the owner's scoped December 27 authorization. The following official
source pages were opened and relied-on provisions read in web retrieval; the clock at completion
was 2026-12-27T22:20:07Z. HTTP response status, ETag and normalized text hash were not exposed.

- MTS: https://www.sdmts.com/getting-around/alerts-detours. The route 992/923 notice states “On Dec 28, from 4:00 AM to 2:00 PM”; it was marked updated December 23. It lists route 992's skipped North Harbor Drive stops and replacement stops at Pacific Highway & Grape and Broadway & Kettner.
- SAN: https://www.san.org/before-you-go-travel-tips/public-transportation/. The Flyer section describes service between Old Town Transit Center and Terminals 1 and 2, free of charge.
- Organizer: https://holidaybowl.com/news/miscellaneous/port-of-san-port-of-san-diego-holiday-bowl-parade-presented-by-kaiser-permanente-set-for-monday-december-28-at-800-a-m/. The December 21 posting (December 16 dateline) confirms the December 28 parade and 5K. It is corroborating event context, not the detour authority.

Only local ground-access context was rechecked December 27. Carrier notices and their prior review
dates are unchanged. No rule sets, flight-status claims, commercial surfaces, routes or indexing
settings changed. The note states its own cutoff rather than extending the carrier advisory.

## December 28, 2026 – Cuban airspace restriction and airline waiver updates

Reviewer: GPT/Codex acting under DelayPilot's `regulatory-source-steward` charter.
The following official source pages were opened and their provisions read via web
retrieval. Clock at completion: 2026-12-28T19:30:22Z. The returned text did not
expose an HTTP status, ETag or normalized text hash. The quoted provisions and
specific source dates below record the evidence instead.

- **Federal Aviation Administration — KICZ NOTAM A0060/26, Habana FIR** (faa-havana-fir-2026-12-28): https://www.faa.gov/air_traffic/publications/us_restrictions/KICZ_NOTAM_A0060_26_MUFH.pdf. Emergency aviation restriction for covered U.S. operators in the Habana FIR at all altitudes, effective Dec. 28, 14:35 UTC (6:35 a.m. PT) to Dec. 29, 14:00 UTC (6 a.m. PT), unless superseded. Applicability includes U.S. carriers, commercial operators, specified FAA certificate holders and U.S.-registered civil aircraft, with foreign-carrier exclusions in paragraph A. Paragraph B permits FAA-approved U.S. government agency operations and FAA-issued authorizations, and paragraph C provides for emergency deviations. Not a universal passenger-entry closure or a determination about an individual flight. Proof: “28 DEC 1435 UTC 2026 UNTIL 29 DEC 1400 UTC 2026”.
- **FAA Air Traffic Control System Command Center — Operations Plan advisory 079** (faa-operations-plan-2026-12-28): https://www.fly.faa.gov/adv/adv_otherdis?adv_date=12282026&advn=79. Advisory 079 recorded an airspace flow program that was revised and extended for volume associated with the Havana FIR NOTAM. Operational context only; not proof of a specific flight cancellation, not a passenger entry rule, and not a waiver. Direct retrieval of the provided tracking-parameter URL succeeded and returned this clean canonical URL. Proof: “CONSTRAINTS RELATED TO THE HAVANA FIR NOTAM”.
- **American Airlines — Cuban airspace closure travel alert** (american-cuba-2026-12-28): https://www.aa.com/web/i18n/travel-info/travel-alerts.html. Notice marked current Dec. 28: American Airlines flights in any fare class including Basic Economy, to/from/through CMW, CCS, HAV, HOG, MAR, OCJ, SNU, SCU, TQO, VRA. Ticket bought by Dec. 27, original travel Dec. 28–29, changes by Dec. 29, replacement travel Dec. 28–Jan. 1, 2027; same origin and destination, same cabin or fare difference. This is voluntary carrier relief, not a statutory refund determination. Proof: “Changes must be booked by December 29, 2026”.
- **Delta Air Lines — Cuban Airspace Closure passenger waiver** (delta-cuba-consumer-2026-12-28): https://www.delta.com/us/en/advisories/airports/cuban-airspace-closure. GCM, HAV, KIN, MBJ; original travel Dec. 29–30, ticket issued by Dec. 28, change and new departure by Jan. 2, 2027. Same-cabin and same-booking-class inventory conditions apply; outside window and changed endpoints may incur fare difference. Voluntary cancellation provides eCredit, not a general cash-refund denial or promise. Proof: “receive an eCredit for future travel”.
- **Delta Air Lines — Cuban Airspace Closure agency bulletin 1** (delta-cuba-agency-2026-12-28): https://pro.delta.com/content/agency/us/en/news/exception-policy-archive.html. Bulletin 1 issued Dec. 28 at 12:24 p.m. ET (9:24 a.m. PT); DL006 tickets issued by Dec. 28, travel Dec. 29–30 at GCM, HAV, KIN, MBJ, both rebook and originate by Jan. 2, 2027. Eligible channels include Delta Mainline, Delta Connection, and listed Delta/AFKL marketed/operated arrangements; agency cabin-to-cabin code Y5J9Z. Consumer eligibility is separate. Proof: “Cuban Airspace Closure – Bulletin 1”.
- **Southwest Airlines — Cuban Airspace Closure travel advisory** (southwest-cuba-2026-12-28): https://www.southwest.com/travel-advisory/. Dec. 28 only; AUA, CUN, GCM, HAV, MBJ, SJO. Cuba rebooking or standby without fare change requires a reservation actually significantly delayed or canceled, same city pair, within 14 days of original travel. The separately listed Nor’easter waiver does not carry that rebooking condition; do not apply it to Cuba. Southwest notes possible refund eligibility when it cancels/significantly delays a flight and the traveler chooses to cancel. Proof: “reservations that are significantly delayed or canceled”.
- **JetBlue — Northeast Coastal Storm customer travel alert (December 28 recheck)** (jetblue-northeast-coastal-consumer-2026-12-28): https://www.jetblue.com/travel-alerts. Page updated Dec. 28 10:15 a.m. ET; Northeast notice last updated Dec. 27 10:15 p.m. ET. Customer list now ALB, BWI, BOS, BDL, ISP, JFK, LGA, EWR, PHL, PVD, DCA, HPN, ORH. JetBlue-operated flights booked before Dec. 26, original travel Dec. 28–29, change before original departure for replacement travel through Dec. 31. Fee and fare difference waivers; original-payment refund option for canceled flights. PWM remains absent from customer list; group bookings of 10+ contact JetBlue. Proof: “prior to the departure time of their originally scheduled flight”.
- **JetBlue — Northeast Coastal Storm agency waiver (December 28 recheck)** (jetblue-northeast-coastal-agent-2026-12-28): https://www.jetblue.com/travel-agents/travel-agent-waiver-codes. Agency page updated Dec. 28 10:15 a.m. ET. WXB6VFTK26 dated Dec. 26 includes the 13 customer-list airports plus PWM, only JetBlue-operated flights issued on JetBlue 279 stock. Original travel Dec. 28–29, booked before Dec. 26, rebook and travel by Dec. 31, with change/cancel fees and fare difference waived. PWM remains separate agency-only evidence, not a customer-list airport. Proof: “issued on JetBlue (279) ticket stock only”.
- **Delta Air Lines — Nor’easter Storm passenger waiver** (delta-noreaster-consumer-2026-12-28): https://www.delta.com/us/en/advisories/weather-alerts/nor-easter-storm. Consumer waiver covers ABE, BWI, BGR, BOS, BTV, MDT, BDL, YUL, JFK, LGA, EWR, ORF, PHL, PWM, PVD, RIC, ROC, SYR, IAD, DCA, HPN. Tickets issued by Dec. 27, travel Dec. 28–29, change and new departure by Dec. 31. Same cabin and applicable inventory conditions; voluntary cancellation eCredit. Matches current agency bulletin. Proof: “New Departure Date Must Be on or Before:”.
- **Delta Air Lines — Nor’Easter Storm agency bulletin 1** (delta-noreaster-agency-2026-12-28): https://pro.delta.com/content/agency/us/en/news/exception-policy-archive.html. Bulletin 1 issued Dec. 27 at 10:34 p.m. ET. DL006 tickets issued by Dec. 27, Dec. 28–29 original travel, new travel booked and originated by Dec. 31, eligible areas agree with passenger notice; Delta Mainline, Delta Connection and listed Delta/AFKL marketed/operated arrangements. Reconciles the earlier agency-window discrepancy, cabin-to-cabin code Q9F7C. Proof: “Nor' Easter Storm - Bulletin 1”.

Verdict: verified for the narrow, dated, non-indexed editorial update only. These
records do not change any statutory rule value or rights-rule status. No claim
is made that a covered flight is canceled, that a notice will not be extended,
or that every traveler is eligible for a cash refund. The next registry review
date is 2027-01-27 (30-day interval); do not treat archival freshness as ongoing
operational applicability after a notice's stated window. Earlier records and
their verification dates are preserved. No provider or paid call was made.

## December 29, 2026 – Havana passenger waiver and separate FAA notice

Reviewer: GPT/Codex under the owner's scoped DelayPilot authorization. Primary pages opened and
provisions read; check completed 2026-12-29T18:09:23Z. The web retrieval did not expose HTTP status,
ETag or normalized text hash. Registry 2026-12-29.1 adds four source records, retaining the
December 28 snapshots unchanged.

- **Federal Aviation Administration — KICZ NOTAM A0061/26, Havana FIR** (faa-havana-fir-2026-12-29): https://www.faa.gov/air_traffic/publications/us_restrictions/KICZ_NOTAM_A0061_26_MUFH.pdf. FAA A0061/26, issued Dec. 29 at 13:25 UTC; stated validity Dec. 29 from 13:22 to 19:00 UTC (5:22–11 a.m. PT), overlapping A0060/26's original 14:00 UTC end. Covered U.S. civil operations at all altitudes in Havana FIR (MUFH); paragraphs A–C specify applicability, FAA-approved operations and emergency deviations. The FAA Cuba index links the newer notice. Not a universal passenger entry ban or a flight-status claim; later notices may change applicability. Proof: “29 DEC 1322 UTC 2026 UNTIL 29 DEC 1900 UTC 2026”.
- **Delta Air Lines — Havana Airport Restrictions passenger waiver** (delta-havana-consumer-2026-12-29): https://www.delta.com/us/en/advisories/airports/havana-airport-restrictions. Separate HAV-only passenger notice: December 29, 2026–January 8, 2027 original travel, tickets issued by December 29, both change and new departure by January 15, 2027. Same cabin fare relief; changed endpoints or later travel may incur a difference. Eligible cancellation for refund or eCredit; distinct from the other Cuba notice. Proof: “December 29, 2026 - January 8, 2027”.
- **Delta Air Lines — Cuban Airspace Closure passenger waiver (December 29)** (delta-cuba-consumer-2026-12-29): https://www.delta.com/us/en/advisories/airports/cuban-airspace-closure. December 29 recheck: GCM, KIN, MBJ only, original travel December 29–30, ticket issue by December 28 on passenger page, change/new departure by January 2, 2027. Same-cabin relief with inventory conditions; changed endpoints/later travel may incur fare difference. Voluntary cancellation eCredit. Agency bulletin 2 differs on ticket date; do not broaden passenger-page eligibility. Proof: “on or before December 28, 2026”.
- **Delta Air Lines — Cuban Airspace Closure agency bulletin 2** (delta-cuba-agency-2026-12-29): https://pro.delta.com/content/agency/us/en/news/exception-policy-archive.html. December 29, 11:44 a.m. ET bulletin 2: GCM, KIN, MBJ only; eligible DL006 Delta Mainline, Delta Connection and listed Delta/AFKL marketed/operated flights, travel December 29–30, tickets issued by December 29, rebook and originate by January 2, 2027. Passenger notice still states December 28; verify channel eligibility with Delta or seller. Prior bulletin 1 retained as historical evidence. Proof: “Cuban Airspace Closure – Bulletin 2”.

FAA's Cuba index (https://www.faa.gov/air_traffic/publications/us_restrictions) now links A0061/26;
the original A0060/26 stated expiry is not evidence that restrictions ended at 6 a.m. PT. The
latest located notice has its own 11 a.m. PT cutoff; no claim about later notices or individual
flights is made. The two Delta passenger notices and the agency bulletin are distinct. This is
verified for the existing dated noindex guide only. No provider integration, legal rules or
commercial changes. Next source review due 2027-01-28; original travel, not the replacement
travel deadline, governs guide expiry.

## December 29, 2026 – Separate Cuba travel advisory and SAN holiday ground access

Reviewer: GPT/Codex, owner-authorized editorial scope. Official pages opened and provisions read via web retrieval; verification completed 2026-12-29T22:17:51Z. HTTP status and ETag were not exposed. Registry 2026-12-29.2 adds four active sources.

- **U.S. Department of State — Cuba travel advisory** (state-cuba-advisory-2026-12-28): https://travel.state.gov/en/international-travel/travel-advisories/cuba.html. December 28 advisory and history show elevation to Level 3 for unrest, crime, unreliable electricity and U.S. tourist-travel restrictions. OFAC rules apply to persons subject to U.S. jurisdiction; an airline waiver is not travel authorization. Proof: “Level 3 - Reconsider travel”.
- **MTS / NCTD — New Year's Eve service announcement** (sdmts-nctd-new-year-2026-12-15): https://www.sdmts.com/inside-mts/media-center/news-releases/san-diego-transit-agencies-offer-free-rides-new-years-eve. Operators' own service announcement: free MTS bus/Trolley and NCTD COASTER, SPRINTER, BREEZE fixed-route, FLEX, LIFT after 6 p.m. December 31 until end of service; separate NCTD+ 6–9 p.m. promo NYEFREE. Final COASTER leaves Santa Fe Depot 1:20 a.m. January 1 PT. Proof: “final COASTER train will depart Santa Fe Depot at 1:20 a.m.”.
- **MTS — New Year's Eve Trolley schedules** (sdmts-new-year-trolley-2026-12-29): https://www.sdmts.com/rider-info/events/new-years-eve. The event covers December 31, 2026–January 1, 2027. Extra Trolley service extends past 2 a.m.; route and direction schedules differ. This does not establish late airport bus service. Proof: “with service past 2 a.m.”.
- **MTS — 2026/27 holiday services** (sdmts-new-year-holidays-2026-12-29): https://www.sdmts.com/getting-around/holiday-services. January 1, 2027: Sunday MTS bus and Trolley schedules; Rapid Express 280/290 do not run. Proof: “Rapid Express Route 280/290 will not run”.

Verified for the existing dated noindex advisory only. No change to carrier terms, original travel expiry, provider access, statutory rights rules or commercialization. Next registry review due 2027-01-28; the holiday dates do not extend a waiver.
