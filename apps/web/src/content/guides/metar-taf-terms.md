---
title: 'Reading a METAR and a TAF without over-reading them'
description: 'One is an observation at a station, the other a forecast for the airport. What each contains, and the conclusions neither one supports.'
pageType: guide
status: published
intent: 'Teach the observation-versus-forecast distinction in aviation weather products and set hard limits on what a passenger may infer from either.'
answerFirst: 'A METAR reports conditions observed at a specific station at a specific moment. A TAF is a forecast for an airport, covering a defined period and revised as conditions change. Both describe operational conditions and nothing else — they do not say whether a flight is safe, whether it will be cancelled, or who is responsible when it is.'
sources:
  - awc-product-help
internalRefs:
  - 'AGENTS.md §1.3'
  - 'AGENTS.md §2'
  - 'DIRECTIVE.md §13'
reviewedAt: '2026-12-24'
nextReviewDue: '2027-06-22'
indexable: true
author: content-editorial-lead
topics:
  - weather
  - operations
---

Airport weather products look cryptic and are not. They are a compressed, standardised way of saying what the sky is doing, written for people who read hundreds of them a day. A traveller can learn enough of the structure in a few minutes to follow along — and the important part of learning them is learning where their authority stops.

## Observation versus forecast

The distinction does all the work.

A **METAR** is an observation. It is a record of what was measured at a particular station at a particular time, usually issued once an hour, with an extra report (a SPECI) when something changes materially. It tells you what happened; it makes no claim about what happens next.

A **TAF** is a forecast. It covers the area within 5 statute miles of the center of an airport's runways. In the United States most run for 24 hours, some for 30, and new ones come out at least four times a day. A forecast is amended when the forecaster's expectation changes. It uses change groups to express the difference between a condition expected to persist, a condition expected to arrive gradually, and a condition expected only temporarily or with some probability.

Confusing the two produces both classic errors: treating a snapshot as a prediction, and treating a forecast as a fact that has already occurred.

## What is in them

Without decoding the exact syntax, the fields are the same ones you would want if you were standing on the airfield.

- **Wind** — direction and strength, including gusts and variability. Wind direction relative to the runways in use is one of the main determinants of how many aircraft an airport can handle.
- **Visibility** — how far can be seen, along with runway-specific visual range information where it is reported.
- **Present weather** — precipitation and obscuration, with the standard abbreviations for kind and intensity.
- **Cloud** — the amount of sky covered at each reported layer and the height of its base.
- **Temperature and dew point** — the pair that matters for fog, for icing conditions, and for aircraft performance.
- **Pressure** — the altimeter setting.
- **Remarks** — additional detail, which varies by country and station.

The exact abbreviations and units are defined by the issuing authority, and some vary by country. Look them up on the [Aviation Weather Center help page](https://aviationweather.gov/help/data/) rather than guessing, because a weather code read wrongly is worse than one not read at all.

## Why the station matters

A METAR belongs to a station, not to a city. That station is usually at the airport, which is what makes it useful, and it is still a point measurement: fog can sit over one end of an airfield and not the other, and a thunderstorm a short distance away is not at the station at all.

When you look up a report, check which station it is. When the nearest usable station is not the airport itself, treat the report as a guide to the area.

## The conclusions neither product supports

This is the section that matters, and it is short.

**Neither says a flight is unsafe.** DelayPilot does not make safety judgements, does not classify emergencies, and does not give safety-critical aviation advice. Whether conditions permit a particular operation is a decision for the crew and the operator, made with information a passenger does not have.

**Neither predicts a cancellation.** Conditions influence capacity, and capacity influences schedules, and none of that determines the outcome for your flight. We never tell a reader that their flight will be cancelled.

**Neither proves a legal cause.** This is the misreading this page exists to prevent. A dramatic forecast does not establish that a specific disruption was outside an airline's control, and it says nothing about whether all reasonable measures were taken. Weather near an airport is context. It is never, on its own, a determination.

## What DelayPilot does with them

DelayPilot shows no live weather today. When you read a report elsewhere, note the station, the time of the observation or the forecast issue, and how old it is.

We do not convert weather into a probability of disruption either. How we describe risk without a percentage is explained in [how DelayPilot estimates disruption risk](/guides/how-delaypilot-estimates-disruption-risk/).

## What you still need to know

To connect weather to your own flight you need two things the weather products cannot give you: where the aircraft that becomes your flight currently is, and what the airline states as the reason for any disruption. Weather explains the environment; those two explain your evening.

## What to do now, in order

1. **Check whether the forecast covers your departure window,** not just the moment you are reading it.
2. **Look at the inbound aircraft as well as the sky.** An aircraft that has not left its previous airport is the more reliable signal.
3. **Treat a bad forecast as a reason to hold options open,** not as a reason to assume the worst outcome.
4. **Do not argue cause from the forecast.** A forecast is not a determination, and a desk is not where a cause argument gets settled.
5. **Ask the airline in writing for the reason recorded for your flight,** and keep the answer.

## Sources

- Aviation Weather Center: the U.S. service that publishes observations and forecasts.

Official sources accessed: December 24, 2026. Legal currency is limited to the dates and versions displayed by those sources. Automated source retrieval does not constitute legal review. No attorney has reviewed this page.

Flight information can change quickly. Confirm critical details with the operating airline and airport.
