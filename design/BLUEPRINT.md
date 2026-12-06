---
artifact: blueprint
domain: delaypilot.app
mode: full
version: 1.1
osaka_version: "1.2"
pack: ""
date: 2026-12-05
seed: "Provenance Board"
direction: D11
axes: {density: balanced, temperature: cool, imagery: data-led, chrome: minimal}
verdict: restyle
score_current: 5.4
score_target: 8.2
evidence: {desktop: [home, tool, hub, art, about, 404], mobile: [home, tool, hub, art], css: true, inferred: [og, legal, dark-theme, jurisdiction-pages, data-sources, mobile-menu, live-result]}
comps: [comp-delaypilot.app-home, comp-delaypilot.app-tool, comp-delaypilot.app-art, comp-delaypilot.app-hub, comp-delaypilot.app-og, comp-delaypilot.app-tool-states]
---

# Osaka Full Blueprint · delaypilot.app · v1.1

v1.1 (2026-12-06): Kevyn approved the comps. Four amendments made at the comp stage are folded in: TOOL-03 now precedes TOOL-02; AD-04's first slot sits below the first screen; ART-01 stamps sit under the H1 (T-06); the input border is a tint of ink on paper. The audit of record stays in Oak-Main/Osaka- `Osaka/audits/delaypilot.app/2026-12-05-full.md`.

## §0 Header

**Domain** delaypilot.app · **Date** 2026-12-05 · **Mode** full · **Pack** 1.2 · **Rulebook** v2.0 (mirror in `Osaka/prompts/rulebook/`; the live copy in Oak-Main/utility-engine `design/_shared/` could not be read from this session, GitHub 403).

**Seen.** Self-captured with Cloudflare Browser Rendering. Viewport captures only; tall viewports stand in for full-page frames.

| Frame | Page | Viewport |
|---|---|---|
| D-home-1 · D-home-2 · D-home-3 | / | 1440×900 · 1440×3200 · 1440×7200 |
| M-home-1 · M-home-2 | / | 390×844 · 390×3400 |
| D-tool-1 · M-tool-1 · M-tool-2 | /connection-risk/ | 1440×900 · 390×844 · 390×3000 |
| D-tool-2 | /flight-status/ | 1440×900 |
| D-tool-3 | /delay-risk/ | 1440×900 |
| D-hub-1 · M-hub-1 | /passenger-rights/ | 1440×900 · 390×844 |
| D-hub-2 · M-hub-2 | /guides/ | 1440×900 · 390×844 |
| D-art-1 · M-art-1 | /guides/minimum-connection-time-vs-realistic-connection/ | 1440×900 · 390×844 |
| D-about-1 · D-about-2 | /about/ · /methodology/ | 1440×900 |
| D-404-1 | an unknown URL (shows the footer) | 1440×900 |

Stylesheet and HTML head read `[CSS]`. Competitor homes captured at 1440×900: `[C-flighty-1]` `[C-airhelp-1]` `[C-airadvisor-1]` `[C-flightaware-1]`.

**Inferred.** OG render (no `og:image` is set), legal pages, the dark theme, jurisdiction pages under Passenger rights, /data-sources/, the mobile menu sheet, and any live (non-demo) result. The site says no licensed flight-data provider is connected yet `[D-home-2]`, so a real lookup today ends in the Unavailable state. That makes Unavailable the state most visitors see; it is designed here as a first-class result.

**Assumptions (file 10).** Monetization not given: ads planned with Mediavine/Raptive-class zones reserved, no affiliate modules. The site already carries affiliate-disclosure and advertising-policy pages `[INF]`. Competitors found by search. Network: standalone.

**Sacred.** Site logic and formulas. The risk bands, the five rights statuses, the six provenance labels, the transfer arithmetic and every demo value keep their behaviour and wording. This Blueprint changes how they look, never what they say or compute. **Forbidden:** none given.

## §1 Verdict and scorecard

**Restyle.** The structure is right and unusually honest: the tool sits in the first screen, every value carries its source and age, and every guide has a dated short answer. The surface is generic: a light-blue product skin in Geist, shared with four other portfolio sites, with prose set wider than any reader can follow and a home page that runs 7,000 px of demo.

| # | Dimension | Current | Target | Evidence |
|---|---|---|---|---|
| 1 | First-screen impact | 6 | 9 | [D-home-1] [M-home-1] |
| 2 | Typography | 5 | 8 | [CSS] [D-hub-1] |
| 3 | Color and contrast | 5 | 8 | [CSS] [D-home-2] |
| 4 | Layout and spacing | 5 | 8 | [D-tool-3] [D-about-1] |
| 5 | Imagery and art direction | 4 | 7 | [D-home-1] [INF] |
| 6 | Component craft | 6 | 8 | [D-tool-1] [M-tool-2] |
| 7 | Mobile composition | 6 | 8 | [M-home-1] [M-tool-2] |
| 8 | Distinctiveness | 4 | 9 | [D-home-1] |
| 9 | Trust and clarity | 8 | 9 | [D-hub-1] [D-about-2] |
| 10 | Attention and retention | 5 | 8 | [D-home-3] [D-art-1] |
| — | Average | 5.4 | 8.2 | verdict: Restyle |

The Quick Pass scored 5.5. Layout drops one point here because the product, methodology and about pages set prose across the full 1,040 px shell, about 130 characters a line `[D-tool-3]` `[D-about-1]`.

**The single change that moves the score most:** turn the six provenance labels into a stamp system on board rows, and carry it through every archetype. It lifts distinctiveness, component craft and trust in one move.

## §2 Current-state audit

### §2.1 Site-wide

**Type.** One family, Geist Sans, two weights (400, 600) `[CSS]`. H1 and body share the face, so the site has no display voice. The wordmark is Geist semibold beside a small swoosh: S-08 `[D-home-1]`. Codes such as `likely_applies` fall back to the system mono stack `[D-hub-1]` `[CSS]`. Tabular numerals exist as a utility `[CSS]`. Scale tokens run 12 to 44 px; most UI sits at 14 px `[CSS]`.

**Palette.** Light theme: base `#EEF5FB`, sunken band `#DCE8F2`, card white, ink `#07111F`, secondary `#58687B`, action `#076CA1` `[CSS]`. Body paragraphs are set in the secondary slate, not ink, across every page `[D-tool-1]` `[D-art-1]`. That passes AA (5.2:1) but reads grey and tired. The ledger accent `#31C5FF` is the dark-theme accent and the radar ornament `[CSS]`. Status roles are well named (safe, watch, critical, unknown) `[CSS]`.

**Grid and widths.** Shell 68 rem (1,088 px), 12 columns, 24 px gutter `[CSS]`. Guides hold a 720 px measure `[D-art-1]`. Product, methodology and about pages do not `[D-tool-3]` `[D-about-1]`. Sections alternate two near-identical blues with hairlines: uniform pacing, S-13 `[D-home-3]`.

**Imagery.** None, apart from a radar-and-routes line ornament in the home hero that sits half behind the form card and loops forever `[D-home-1]` `[CSS]`. No OG image; the Twitter card is `summary` `[CSS]`.

**Chrome.** Header: wordmark, five nav items, and a three-part System / Light / Dark switch in the action slot `[D-home-1]`. Mobile header: wordmark and a boxed "Open menu" text button `[M-home-1]`. Footer: four link columns on the sunken blue with no wordmark, no description and no legal line in view `[D-404-1]`.

**Motion.** Two infinite 12 s ambient loops (radar sweep, route packets), a globe draw, and scroll-driven reveals; reduced motion is honored `[CSS]`. More than one principle.

**Trust.** Strong. Dated short answers `[D-art-1]`, reviewed stamps on every guide card `[D-hub-2]`, a methodology page that says what the code does `[D-about-2]`, an about page that says who does not pay for it `[D-about-1]`, and the six-label vocabulary `[D-home-2]`. The weakness is visual: these read as body text, not as components.

**Monetization zones.** None reserved `[D-home-3]` `[CSS]`.

**Tells fired.**

| Tell | Where |
|---|---|
| T-11 default brand mark: no OG image, wordmark in the body face | [CSS] [D-home-1] |
| S-08 wordmark in the body font | [D-home-1] |
| S-17 theme switch with no stated reason, in the header's action slot | [D-home-1] |
| S-13 uniform section heights and bands | [D-home-3] |
| S-19 full-width prose at 1440 | [D-tool-3] [D-about-1] [D-about-2] |
| S-10 underlined link text inside filled buttons | [D-home-1] |

ANTI-TELLS measured none for this row; T-07 does not fire (the demo's "Updated 4 minutes ago" sits inside a labeled demo frame, and no status dot pulses) `[D-home-2]` `[CSS]`.

**UNIQUENESS §6, row 16.**

| Field | Ledger | Observed | Result |
|---|---|---|---|
| Text face | Geist | Geist Sans 400/600 | Matches. **U-02 fail:** Geist is the text face on cfbapex.com, consomee.com, delaypilot.app, dukefantasy.com and repair-or-replace.net (cap 3) |
| Display face | — | H1 in Geist | Matches. No display face, so no U-01 claim either |
| Accent | #31C5FF | Light actions #076CA1; #31C5FF dark only | U-03 pass (nearest admissionaddition.com, ΔE 19.7) |
| theme-color | #eef5fb | #eef5fb light, #07111f dark | **U-04 fail:** ΔE 0.7 from furforecast.com, 3.4 from flufollower.com |
| Tells | none | T-11 plus S-series above | Fixed by this Blueprint |
| Cross-links | — | Footer stays on-domain | U-07 pass |

Both failures are new and belong in UNIQUENESS §5 as collisions. This Blueprint resolves delaypilot.app's side of each.

### §2.2 Per archetype

**HOME.** Desktop first screen: header, H1, dek, two buttons, and a tool card that runs from y 120 to y 1,060 `[D-home-1]` `[D-home-2]`. Below the buttons the left six columns are empty for 500 px. Two "Track a flight" buttons sit 470 px apart. Each field stacks label, a two-line hint, then the example value as loose text, then the input, so the examples read as labels `[D-home-1]`. Below the fold: a three-bullet trust strip, the six-label legend as pills in a 3×2 grid, and the full demonstration itinerary inline, which runs past y 7,200 `[D-home-3]`. Each demo card repeats a dashed "Demo · Updated 4 minutes ago" box plus a "Demo data — not a live flight." line `[D-home-2]`. Mobile: H1, dek and both buttons fit in the first screen; the tool card's title shows at the bottom edge `[M-home-1]`. Works: promise in the H1, tool in the first screen, honest note about the provider. Fails: dead left column, duplicate action, form hierarchy, length of the demo. Top three: recompose HOME-01; restyle the form; frame the demo once.

**TOOL** (flight status, delay risk, connection risk). First screen: H1 and dek in a blue band, then an explainer H2 and full-width prose; the result card starts at y 480–500 `[D-tool-1]` `[D-tool-2]`. The connection result is the best component on the site: a "44 of 51 minutes" bar, a heuristic note, a four-step band legend `[D-tool-1]`. The result is still set at 14–16 px, smaller than the section headings. Mobile: the transfer table keeps three columns at 390 px, so "Not required on this transfer" wraps to four lines and derivation pills wrap to two `[M-tool-2]`. Top three: make the result the largest typographic moment; hold prose at 720; rebuild the mobile table as rows.

**HUB** (guides index, passenger-rights explainer). Guides repeats its title and dek twice, once in the band and again as an H2 under it `[D-hub-2]` `[M-hub-2]`. Five cards in a two-column grid with "Last reviewed" lines `[D-hub-2]`. Passenger rights opens on a short-answer panel, a reviewed date, then a five-status table whose header row wraps "On a rights card" `[D-hub-1]`; on mobile the short answer fills most of the first screen `[M-hub-1]`. Top three: list guides as board rows; render the five statuses as verdict stamps; shrink the short answer.

**ART** (guides). First screen: H1, short-answer panel 812 px wide at 18 px, reviewed date, then body at 720 px in secondary slate `[D-art-1]`. A repo path appears in body copy in mono `[D-art-1]` (a copy matter, noted for Kevyn, not changed here). On mobile the short answer fills the whole first screen `[M-art-1]`. No TOC, no end rail, no sources block in the frames `[INF]`. Top three: short answer at text size on a ticket surface; ink body; an "on this page" rail and an end rail.

**ABOUT** (about, methodology). Header band and H2 sections with prose across the full shell `[D-about-1]` `[D-about-2]`. Content is strong; layout is undifferentiated.

**404.** H1, a line, and nine pill links, then the footer `[D-404-1]`. Clear, but the pills read as tags.

**CHROME and OG** are covered in §2.1.

### §2.3 Pages that deviate

The home page carries the full demonstration itinerary, which is TOOL content inside HOME `[D-home-3]`. It stays (A-03), but it is framed and paced as one module, HOME-06.

## §3 Competitive Beat Sheet

| # | Dimension | Flighty | AirHelp | AirAdvisor | FlightAware |
|---|---|---|---|---|---|
| 1 | First-screen impact | 8 | 8 | 6 | 4 |
| 2 | Typography | 8 | 6 | 6 | 6 |
| 3 | Color and contrast | 7 | 5 | 5 | 5 |
| 4 | Layout and spacing | 7 | 7 | 6 | 5 |
| 5 | Imagery | 8 | 4 | 4 | 2 |
| 6 | Component craft | 7 | 7 | 6 | 5 |
| 7 | Mobile (inferred) | 7 | 6 | 5 | 5 |
| 8 | Distinctiveness | 8 | 5 | 4 | 4 |
| 9 | Trust and clarity | 6 | 6 | 7 | 4 |
| 10 | Attention and retention | 7 | 6 | 4 | 6 |
| — | Average | 7.3 | 6.0 | 5.3 | 4.6 |

FlightAware served a B2B products page to the capture, not its consumer tracker `[C-flightaware-1]`; its score reflects that page.

| Competitor | Their strength | How we exceed it | What we will not copy |
|---|---|---|---|
| Flighty | A huge confident headline and phone imagery that shows the product telling the truth `[C-flighty-1]` | Our result is the truth with its receipts: every value on a board row with its provenance stamp, which no competitor shows | Award badges, notification-card collages, a phone in a hand |
| AirHelp | One question ("What went wrong?") with three big choices in the first screen `[C-airhelp-1]` | A three-field tool with hints under each field and a no-booking-code ticket, set calmer and faster to scan | Gradient hero, stock couple at a gate, "Get up to $650!" money promise |
| AirAdvisor | Trust strip, review count and press logos at the top `[C-airadvisor-1]` | Trust as method: stamps, reviewed dates, methodology one click away from every result | Stat strip (T-09), press-logo row (S-15), urgency copy, stock portrait |
| FlightAware | Dense, data-first credibility `[C-flightaware-1]` | Board rows give the same density with a reader's measure and a clear verdict | Default blue links, unstyled card grid |

## §4 Direction

**Seed:** Provenance Board. **Base:** D11 Departure Board. **Axes:** balanced density, cool temperature, data-led imagery, minimal chrome.

**Concept.** DelayPilot is an airport departures board that shows its working. Every value sits on a board row in a monospaced face, and at the row's end a stamp says where the value came from and how old it is. The page around the board is quiet paper, so the board and its stamps carry the whole brand.

**Why it wins.** A disrupted traveler is scanning, tired and on a phone; the departures board is the one visual grammar every traveler already reads at a glance. Competitors sell certainty (money promises, smiling couples); DelayPilot's whole method is calibrated uncertainty, and the stamps make that method visible instead of hiding it in prose. No site in the niche, and none in the portfolio, looks like a board with receipts.

**Mood in words.** Concourse at 5 a.m.: matte paper, slate board, one signal yellow, mono codes, nothing glossy, nothing moving unless a value changed.

**Signature move.** Provenance stamps on board rows: six stamp shapes in DM Mono caps (LIVE, CACHED, STALE, DEMO, UNAVAILABLE, HEURISTIC), each with its own border treatment, sitting at the right end of every value row. Where it appears: HOME, in the hero board and the label legend; TOOL, on every result row and the transfer table; HUB, as REVIEWED stamps on each guide row; ART, as the REVIEWED stamp in the header and on the short answer's tab; ABOUT, numbering each rule; 404, as a board of destinations; OG, as the bottom board row.

**References from file 11 used as vocabulary.** Airport wayfinding (signal yellow on dark, pictogram restraint), split-flap boards (row rhythm, mono codes), rail timetables (route connectors), postal and customs stamps (bordered caps labels). Conventions only, copied from no one.

## §5 Design system spec

### §5.1 Token Card

```
TOKEN CARD · delaypilot.app · v1.0
Display: Schibsted Grotesk — weights 400, 700
Text: Schibsted Grotesk — weights 400, 700 (same family)
Mono: DM Mono — 400, 500 (codes, times, stamps, wordmark)
Fallbacks: Schibsted→Arial-metric sans with size-adjust; DM Mono→ui-monospace
Scale (px): 13 · 15 · 17 · 21 · 26 · 33 · 41 · 52   base 17/1.6
Colors: paper #F3F1EC · surface #FFFFFF · ink #15181B · muted #565B62 · line #D8D5CD · board #2E3A44 · signal #F7E000 · signal-ink #15181B
Semantic (tools only): safe #126B4F · watch #8A5A00 · critical #B4233A · unknown #5B6573
Contrast: ink/paper 15.8:1 · muted/paper 6.1:1 · ink/signal 13.3:1 · paper/board 10.3:1 · signal/board 8.7:1 · watch/surface 5.9:1 · critical/surface 6.5:1
Spacing unit: 8px · section scale desktop 48/80/120 · mobile 32/48/72
Grid: 12 col / 24px gutter @1440 (shell 1200) · 4 col / 16px gutter @390
Radius: 2px · Elevation: hairline borders only
Motion: "the board settles" — one 6px flap-down with fade, 200ms, cubic-bezier(.2,0,0,1), when a value or state changes; reduced-motion = static
Content widths: prose 720 · data 1200 · tool input 640
Dark scheme: paper→#232C34 · surface→#2E3A44 · ink→#EDEAE3 · muted→#A9B2BA · signal unchanged
```

### §5.2 Typography rules

H1 Schibsted 700 at 52 desktop / 33 mobile, line height 1.05, tracking −2%. H2 700 at 33 / 26, 1.15. H3 700 at 21 / 21. Body 400 at 17/1.6, ink, never muted. Muted is for hints, captions and metadata only. Every time, code, airport, flight number, minute count and stamp is DM Mono with tabular figures; times 400, stamps and labels 500 in caps at 13 px, tracking +8%. The wordmark is DM Mono 500 caps. Headline-to-body ratio 3.1× desktop, 1.9× mobile. Measure 60–72 characters.

### §5.3 Color roles

Paper is the page. Surface white is for the tool panel, result cards and the short-answer ticket. Board slate is the header strip, the footer, the short-answer tab, the OG field and the hero board. Signal yellow has two jobs only: the primary button and the wordmark flap. It never marks a status, so it cannot be confused with Watch. Status is carried by stamp shape plus label plus semantic color, never by color alone. Links are ink with a 1 px underline at 2 px offset; hover thickens the underline to 2 px.

### §5.4 Layout

Shell 1,200 px. Prose holds 720 px on every template, ABOUT and TOOL included. Data modules may run 1,200. Section pacing alternates one airy prose section (120 px top) with one dense board module (80 px), never two dense in a row. One left edge per screen. The sunken-blue bands go; sections separate by space and a single hairline.

### §5.5 Imagery treatment

Typographic and data-led: the board is the image. One optional photo slot exists, a wide horizon band on ABOUT, shot at blue hour across an empty apron with no aircraft, no people and no logos. Ratios: horizon band 21:9; OG 1200×630, typographic.

### §5.6 Motion inventory

Principle: the board settles. A value row flaps down 6 px and fades in over 200 ms when its value or stamp changes (result arrival, state change). Nothing loops. The radar sweep, route packets and globe draw are removed; scroll-driven reveals are removed. Buttons change color in 120 ms with no movement. Reduced motion: every change is instant.

### §5.7 Components

- **Buttons.** Primary: signal fill, ink text, 2 px radius, 48 px tall, label 15/700, no underline. Secondary: 1 px ink border on surface, ink text. Text: ink with underline and a mono arrow.
- **Board row.** Label left (15 muted), value center (DM Mono 21 ink), stamp right; hairline between rows; 56 px row height desktop, 48 mobile.
- **Provenance stamps.** DM Mono 500 caps 13 px, 2 px radius, 4 px × 8 px padding. LIVE: solid 1.5 px safe border with a filled square. CACHED: single 1 px ink border. STALE: double 1 px watch border. DEMO: dashed 1 px ink border on a 45° hatch. UNAVAILABLE: dotted 1 px unknown border, value shown as an em dash. HEURISTIC: open brackets in ink, no box.
- **Verdict stamps (rights).** The five rights statuses as larger stamps (15 px) with a left notch, in their semantic colors.
- **Card.** One style: surface, 1 px line border, 2 px radius, 24 px padding, no shadow. Hover on linked cards: border to ink.
- **Table.** Hairline rows, no zebra, DM Mono right-aligned minutes, sticky header on tables over 8 rows. Below 600 px it becomes a list of board rows.
- **Form and input.** Label above (15/700), hint below the label (15/400 muted), example below the input (13 mono muted, prefixed "e.g."), 48 px input, 1 px border in a 45% ink-on-paper tint, 2 px signal focus ring plus 2 px ink offset.
- **Nav.** Board strip, five items in paper at 15/400, active item marked with a 2 px signal underline.
- **Footer.** Board strip: wordmark flap, one-line description, four link columns, legal line, theme control.
- **Chips.** Replaced by board rows or text links everywhere; no pill shapes remain.
- **Callout.** Ticket: surface, 1 px line border, a board-slate tab on top-left with a mono caps label.
- **Trust modules.** REVIEWED stamp; method link chip "METHOD →" in mono; sources list with mono domain labels.

## §6 Per-archetype layout spec

### HOME

**First-screen contract.** Desktop 1440×900: board strip header; H1 and dek in columns 1–6; the tool panel in columns 7–12 with title, three required fields and the primary button above the fold; a four-row demo board under the dek; the NO BOOKING CODE stamp as the trust cue. Mobile 390×844: header 56 px; H1, dek, primary button and the demo text link; the tool panel's title and first field visible above 844.

`HOME-01 · Hero · MODIFY` — Columns 1–6, top padding 96. H1 text unchanged, 52/1.05. Dek 21/1.5 ink, max 560 px. Action row: "Track a flight" becomes the secondary button on desktop (focuses the panel), primary on mobile; "Try the demo" becomes a text button with a mono arrow. Both keep their targets. The radar ornament is removed. Mobile: columns 1–4, H1 33, dek 17, primary full width.
`COPY HOME-01/stamp — 2–4 words — trust cue — tone: plain` (Kevyn writes; current "No booking code required" fits)

`HOME-02 · Tool panel · MODIFY` — Columns 7–12, surface card, 32 px padding. Title H3 21. Fields: Airline and Flight number on one row; Date full width; From and To on one row. Each field: label, hint, input, example line ("e.g. Demo Airline", "e.g. 101") beneath in 13 mono. Every hint keeps its words. Buttons: primary "Track a flight", secondary "Open the demonstration itinerary". The "No booking code required" callout becomes a ticket with a board tab reading NO BOOKING CODE. States: empty; filled; loading (button label keeps its text, a 2 px signal bar runs under the panel title once); result (scroll to HOME-06 area with the board settle); unavailable (the panel shows an UNAVAILABLE stamp row and the existing sentence, plus the demo text link); error under the field in critical.

`HOME-03 · Demo board specimen · ADD` — Columns 1–6 under HOME-01, desktop only (on mobile it follows HOME-02). Board slate, four rows: DM1→DM2 segment, DM2→DM3 segment, connection slack, overall status; each with its stamp. It shows existing demo values only. Caption 13 muted: `COPY HOME-03/caption — 8–14 words — says the board is the demonstration itinerary — tone: plain`.

`HOME-04 · Trust strip · MODIFY` — Full width under the hero. Three stamps in a row (source-linked status, versioned rules, no booking code), then the provider note as an UNAVAILABLE board row. Same words.

`HOME-05 · Six labels · MODIFY` — The signature legend. Two columns desktop (stamp left 200 px, definition right), six rows; mobile one column. H2 unchanged. The closing caution line becomes a 13 px muted line under the board.

`HOME-06 · Demonstration itinerary · MODIFY` — One DEMO frame: a 4 px hatched left rule and a DEMO stamp at top-right of the whole module. Inside, each card's dashed demo box becomes its footer line in 13 mono muted; every demo sentence stays. Route as a rail: DM1 —— DM2 —— DM3 with mono codes 33 px and connectors; segment cards as board rows. "Show operational detail" disclosures keep their behaviour.

`HOME-07 · Next step and assessment · MODIFY` — The action checklist as a numbered board (mono 01, 02…). Risk band as a four-cell segmented bar with the current cell filled in its semantic color and labeled; HEURISTIC stamp beside it.

`HOME-08 · Connection · MODIFY` — Same component as TOOL-03 and TOOL-05.

`AD-01 — after HOME-08 — reserved 300px desktop / 280px mobile`

`HOME-09 · Weather and airspace note · KEEP` — Restyled as a ticket callout.

| ID | Section | Status | Note |
|---|---|---|---|
| HOME-01 | Hero | MODIFY | Ornament removed, both CTAs kept |
| HOME-02 | Tool panel | MODIFY | Examples move under inputs, all words kept |
| HOME-03 | Demo board specimen | ADD | Existing demo values only |
| HOME-04 | Trust strip | MODIFY | Stamps |
| HOME-05 | Six labels | MODIFY | Signature legend |
| HOME-06 | Demonstration itinerary | MODIFY | One demo frame |
| HOME-07 | Next step and assessment | MODIFY | Numbered board, segmented band |
| HOME-08 | Connection | MODIFY | Shared TOOL component |
| HOME-09 | Weather note | KEEP | Ticket callout |

### TOOL (flight status, delay risk, connection risk)

**First-screen contract.** Desktop: header; H1 and dek at 720; a METHOD → chip; the result card's title row and headline figure above y 900. Mobile: H1, dek, and the result card's headline figure inside 844.

`TOOL-01 · Header · MODIFY` — Paper, not a blue band. H1 unchanged at 41 desktop / 33 mobile; dek 21/1.5 at 720. METHOD → chip under the dek linking to /methodology/ (new internal link).

`TOOL-02 · Explainer · MODIFY` — Follows TOOL-03 on both viewports, so the result leads. Columns 1–7 prose at 720. On connection risk, columns 9–12 hold a three-row board (available, required, slack) from the demo.

`TOOL-03 · Result card · MODIFY` — The largest typographic moment on the site: the headline figure ("7 min slack", "No delay estimated", "Scheduled") in DM Mono 41/1.0 desktop, 33 mobile, with its stamp. The minutes bar becomes a segmented band with a tick at 44 of 51. Band legend as four labeled cells. HEURISTIC stamp with its sentence. One protected itinerary appears as a verdict stamp.

`TOOL-04 · Times · MODIFY` — Board rows: label, time 21 mono, airport code 15 mono, zone and date 13 muted, ESTIMATED as a stamp.

`TOOL-05 · Transfer components · MODIFY` — Desktop: hairline table, minutes right-aligned mono, derivation as stamps. Mobile below 600 px: one board row per step, step name left, minutes right, stamp under the name. Every cell's words stay.

`TOOL-06 · Assumptions and unknowns · MODIFY` — Two columns desktop. "What we do not know" items each lead with an UNAVAILABLE mark.

`AD-02 — after TOOL-06 — reserved 300px desktop / 280px mobile`

States for comps: empty, filled, loading, result, unavailable, error.

| ID | Section | Status | Note |
|---|---|---|---|
| TOOL-01 | Header | MODIFY | Method chip added |
| TOOL-02 | Explainer | MODIFY | Prose to 720 |
| TOOL-03 | Result card | MODIFY | Headline figure, segmented band |
| TOOL-04 | Times | MODIFY | Board rows |
| TOOL-05 | Transfer table | MODIFY | Rows on mobile |
| TOOL-06 | Assumptions | MODIFY | Two columns |

### HUB (guides index; passenger rights)

**First-screen contract.** Desktop: H1, one-line definition, count stamp ("5 GUIDES"), the first three guide rows. Mobile: H1, definition, first guide row.

`HUB-01 · Header · MODIFY` — H1 and dek unchanged. The repeated H2 and dek stay until Kevyn decides (see §9); styled as a mono section label so the repeat reads as a list heading.

`HUB-02 · Guide list · MODIFY` — Board rows, not a card grid: title 21/700, dek 15 muted, REVIEWED stamp right. First row featured at H2 size. Whole row is the tap target.

`HUB-03 · Rights short answer · MODIFY` — Ticket with a board tab THE SHORT ANSWER, text 17/1.6 ink, 720 wide.

`HUB-04 · Five statuses · MODIFY` — Each status as a verdict stamp, code in DM Mono, meaning beside it. Mobile: stacked rows, no table.

`HUB-05 · Jurisdiction rows · MODIFY [INF]` — Board rows with the rule set and effective date as stamps.

`AD-03 — after the sixth guide row, once the list passes six — reserved 280px both`

| ID | Section | Status | Note |
|---|---|---|---|
| HUB-01 | Header | MODIFY | Repeat held for Kevyn |
| HUB-02 | Guide list | MODIFY | Board rows |
| HUB-03 | Short answer | MODIFY | Ticket |
| HUB-04 | Five statuses | MODIFY | Verdict stamps |
| HUB-05 | Jurisdictions | MODIFY | Inferred |

### ART (guides)

**First-screen contract.** Desktop: H1, a row of GUIDE and REVIEWED stamps under it, short-answer ticket, start of body; TOC rail columns 10–12. Mobile: H1, the stamp row, and the short answer, which now ends before y 780.

`ART-01 · Header · MODIFY` — H1 41 / 33, then one row with the GUIDE stamp and the REVIEWED stamp (same date text). Nothing sits above the H1, so T-06 cannot fire.
`ART-02 · Short answer · MODIFY` — Ticket, 17/1.6, 720 wide.
`ART-03 · On this page · ADD` — Columns 10–12, sticky from y 96, H2 list in 15; shown when the page has four or more H2s. Mobile: none.
`ART-04 · Body · MODIFY` — 720 measure, 17/1.6 ink; H2 26; inline code in DM Mono on a line-colored tint.
`ART-05 · Sources and method · MODIFY [INF]` — Mono domain labels, METHOD → chip.
`ART-06 · Read next · ADD` — End rail of three guide rows. Retention modules on ART: TOC, read next, method chip (cap three).
`AD-04 — first slot after the first ~400 words of ART-04 (never in the first screen), then every ~400 words — reserved 300px desktop / 280px mobile; 300×600 sidebar under ART-03 on desktop`

| ID | Section | Status | Note |
|---|---|---|---|
| ART-01 | Header | MODIFY | Stamps |
| ART-02 | Short answer | MODIFY | Ticket |
| ART-03 | On this page | ADD | Desktop only |
| ART-04 | Body | MODIFY | Ink at 720 |
| ART-05 | Sources | MODIFY | Inferred |
| ART-06 | Read next | ADD | Three rows |

### ABOUT (about, methodology, data sources)

**First-screen contract.** H1, dek at 720, the first rule with its mono number. Mobile: H1, dek.

`ABOUT-01 · Header · MODIFY` — Paper; optional horizon band IMG-01 below on /about/ only.
`ABOUT-02 · Rules · MODIFY` — Each H2 section gets a mono counter (01, 02…) in the left margin at desktop and prose at 720.

### 404

`404-01 · Board of destinations · MODIFY` — H1 unchanged; the nine links become a departures board: destination name left, mono path right, arrow. Mobile: one column of rows.

### CHROME

`CHROME-01 · Header · MODIFY` — Board strip 64 px desktop, 56 mobile, sticky. Wordmark flap: signal tile 28 px with the existing mark in ink, then DELAYPILOT in DM Mono 500 caps, paper. Five nav items. Right: primary button "Track a flight" (to the home tool). Theme switch moves to CHROME-02. Mobile: flap plus a 44 px "Menu" control (icon and word); the sheet lists the same items in the same order, then the theme control.
`CHROME-02 · Footer · MODIFY` — Board strip: wordmark flap, `COPY CHROME-02/description — 15–25 words — what DelayPilot is — tone: plain, exact`, the four existing columns, legal line, theme control.

### OG

`OG-01 · Social card · ADD` — 1200×630, board field, 80 px safe zone. Wordmark flap top-left; title in Schibsted 700 at 64, paper; bottom board row in DM Mono with a stamp (GUIDE, TOOL, RIGHTS or DELAYPILOT). Variants: default, tool, guide, rights.

## §7 Attention and retention layer

- **First-screen contracts:** stated for every archetype in §6.
- **OG system:** OG-01, four variants, typographic, no photo.
- **Favicon set:** SVG signal tile with an ink split line and the existing mark; 32, 180, 512 and maskable 512. Matches the wordmark flap.
- **Trust modules:** REVIEWED stamps, METHOD → chip on every TOOL and ART page, the six-stamp legend on HOME, sources with mono labels.
- **Retention devices:** HOME: demo board, six-label legend. TOOL: method chip, related tools row. ART: TOC, read next, method chip. Never more than three per page.
- **Monetization zones:** AD-01 to AD-04 as specified; none in any first screen; none above an H1; unfilled slots take zero height.
- **Sticky budget:** header plus one (ART TOC on desktop, or the mobile anchor allowance). Never a sticky CTA.
- **Mobile ergonomics:** 48 px buttons and inputs, 8 px between targets, menu as a sheet, tables become rows.
- **Never appears:** pulsing dots, ambient loops, pills, gradient bands, money promises, stock travelers, airplane heroes.

## §8 Asset list and image prompts

| ID | Slot | Ratio | Size | Subject |
|---|---|---|---|---|
| IMG-01 | ABOUT-01 horizon band (optional) | 21:9 | 2000×857 | Empty apron at blue hour |
| OG-01 | Social card | 1.91:1 | 1200×630 | Typographic, no image |
| FAV-01 | Favicon | 1:1 | SVG + 512 | Signal tile, split line |

```
IMG-01 — ABOUT-01 horizon band — 21:9 — 2000×857
Prompt: Wide documentary photograph of an empty airport apron at blue hour, seen from low across wet concrete toward a distant line of yellow taxiway edge lights and a flat horizon; the sky a deep slate fading to pale grey at the horizon; long lens compression, 85mm equivalent, everything sharp to infinity; muted palette of slate, concrete grey and a few points of signal yellow; the top two thirds of the frame is calm sky so it can be cropped hard; no aircraft, no people, no vehicles, no logos, no signage text, no lens flare, no dramatic HDR, no orange sunset.
```

```
FAV-01 — favicon — 1:1 — SVG, 32, 180, 512, maskable 512
Description: a square tile in signal #F7E000 with 2px corner radius at 32px scale; a single horizontal ink #15181B hairline across the middle like a split-flap seam; the existing DelayPilot check-swoosh mark centered in ink above the seam's midpoint; no letters; maskable version adds 10% paper margin.
```

## §9 Phased plan and acceptance

**Phase 1 · Quick wins (this week)**
1. CHROME-01: theme switch to footer; primary button in the header.
2. HOME-01: remove the radar ornament; demote the hero "Track a flight" on desktop.
3. HOME-02: examples move under the inputs; hints stay.
4. TOOL-02, ABOUT-02: prose held at 720 on every template.
5. ART-04, TOOL-02: body text in ink, not muted.
6. OG-01: default card.
7. Motion: remove the ambient loops and scroll reveals.

Acceptance: at 1440×900 the header shows no theme switch and one signal button; the home hero shows no ornament; no paragraph on any template runs wider than 720 px; body text measures ink; an OG image resolves for the home page.

**Phase 2 · Core restyle**
Token Card in full: Schibsted Grotesk, DM Mono, paper, board, signal. CHROME-01 and CHROME-02 board strips. Provenance stamps and board rows on HOME, TOOL and ART. TOOL-03 headline figure and segmented band. TOOL-05 mobile rows.

Acceptance: HOME first screen at 1440×900 shows H1 at 52 px Schibsted, the tool panel with its primary button above the fold, the four-row demo board, and the wordmark flap; no Geist loads; the connection result at 390 px shows "7 min" in DM Mono at 33 px inside the first screen of the card; the transfer table at 390 px has no cell wrapping past two lines; all six stamps render in their distinct borders.

**Phase 3 · Full vision**
HUB-02 board list, HUB-04 verdict stamps, ART-03 TOC, ART-06 read next, 404-01 board, OG variants, IMG-01, favicon set, dark scheme on the new tokens, ad zones reserved.

Acceptance: every archetype shows at least one stamp; the guides index is rows, not cards; the OG card exists in four variants; the dark scheme base is #232C34; reserved ad zones measure 300/280 px and collapse to zero when empty.

**Content preservation.** No H1 or title changes (A-02). No text removed: every hint, demo line and caution stays (A-03). Every CTA keeps a visible target; the two hero buttons stay (A-31). Internal links only grow (A-04). The demo values, bands, statuses and arithmetic are untouched (A-07, sacred).

**Decisions for Kevyn.** 1: the guides index repeats its title and dek; removing the repeat lowers the word count, so it stays until you say otherwise. 2: a repository path appears in one guide's body copy; that is copy, so it is yours. 3: register the new collisions (Geist on five sites; delaypilot.app and furforecast.com theme-color) in UNIQUENESS §5.

## §10 Design Seed

```yaml
seed:
  name: "Provenance Board"
  domain: delaypilot.app
  status: proposed
  direction: D11
  axes: {density: balanced, temperature: cool, imagery: data-led, chrome: minimal}
  signature_move: "every value sits on a mono board row with a provenance stamp at its end saying where it came from and how old it is"
  type: {display: "Schibsted Grotesk", text: "Schibsted Grotesk", mono: "DM Mono"}
  palette: ["#F3F1EC", "#15181B", "#F7E000", "#2E3A44", "#D8D5CD"]
  imagery: "typographic and data-led; one optional blue-hour horizon band with no aircraft or people"
  chrome: "board-slate header and footer strips; signal wordmark flap; hairline everything else"
  motion: "the board settles: one 6px flap-down with fade, 200ms, only when a value changes"
  motifs_claimed: ["provenance stamps", "board rows", "signal wordmark flap", "route rail with mono airport codes"]
  motifs_forbidden_here: ["album textures", "scanned ephemera", "cloth", "foil", "Sky Strip"]
  holds: {faces: ["Schibsted Grotesk", "DM Mono"], colors: ["#F7E000", "#2E3A44"]}
  reasons: {}
  nearest_seed: "Signal Teal — differs by direction (D11), accent (signal yellow vs teal), chrome (board strips vs Sky Strip) and motifs"
  supersedes: null
  blueprint_version: 1.1
  date: 2026-12-05
```

theme-color: `#2E3A44` (light scheme) and `#232C34` (dark scheme). `#2E3A44` sits ΔE 15.0 or more from every theme-color in §6 (nearest benefitdial.com 15.0); `#232C34` sits ΔE 10.5 from the nearest (refund-radar.com) at L* 17.5, outside T-02. Signal `#F7E000` sits ΔE 22.1 from the nearest accent (stargazr.io) and outside the T-03 hue range (54°). Neither text nor display face is used by another live site. Travel sites that may later want D11 (luggageliason.com, shipcutoff.com, relocationstation.app) must differ from this seed on more than palette (U-05).

## §11 QA pass and comp index

```
QA
Tells: PASS — T-01…T-16 and S-01…S-20 checked against the proposed design; T-11, T-12, S-08, S-10, S-13, S-19 resolved; S-17 kept with a reason (travelers check flights in dark cabins and terminals), control moved to the footer
Sameness: PASS — nearest seed Signal Teal; differs by direction (D11), accent hue (yellow vs teal), chrome (board strips vs Sky Strip)
Acceptance: PASS — no title, H1 or sentence removed; both hero CTAs kept with targets; internal links grow; demo values and bands untouched
Weight: PASS — 2 families (Schibsted Grotesk, DM Mono) / 4 weights / 4 core colors / one motion principle / no autoplay / IMG-01 sized to slot
Fold: PASS — first-screen contracts stated for HOME, TOOL, HUB, ART, ABOUT and 404 at 1440×900 and 390×844
```

Feel (mobile, home): not measured. The PageSpeed Insights API returned its daily-quota error on two tries today, and the web page did not finish its run in the capture tool — for Claude Code.

| Comp ID | Archetype | Viewport | Status |
|---|---|---|---|
| comp-delaypilot.app-home | HOME | 1440 and 390 | approved 2026-12-06 |
| comp-delaypilot.app-tool | TOOL | 1440 and 390 | approved 2026-12-06 |
| comp-delaypilot.app-tool-states | TOOL, CHROME | 1440 | approved 2026-12-06 |
| comp-delaypilot.app-art | ART | 1440 and 390 | approved 2026-12-06 |
| comp-delaypilot.app-hub | HUB | 1440 and 390 | approved 2026-12-06 |
| comp-delaypilot.app-og | OG | 1200×630 | approved 2026-12-06 |
