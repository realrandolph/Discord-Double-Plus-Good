# Discord Double Plus Good

A fork of Discord Plus+ V1 with the complete tabbed toolkit restored and
reliable automatic session capture. The userscript is self-contained; no build
step is required.

## Features

- **Delete tab:** one-click bulk deletion of the current channel's messages
  authored by the logged-in account (or a specified author ID), with date,
  content, link, file, NSFW and pinned filters. Uses Discord server-side message
  search first for fast indexed finding, with automatic fallback to paginated
  channel history when search is unavailable. Includes **Delete delay** and
  **Edit** and **Fetch/Search** delay sliders (defaults 1s delete/search and 2.5s
  edit), adaptive rate-limit increases reflected back into the sliders, randomized jitter on
  all paced operations (edits/deletes, search/history/export page requests, 429
  retries and pre-emptive cooldowns), rate-limit header handling, 429 retry
  buffering, automatic runtime increase of delete/fetch/search delays whenever
  a rate limit is hit, 202 search-index warm-up retries, explicit success/failure
  logging, Scanned/Deleted/Failed counters and Stop control. By default each
  message is first overwritten with a short 1984-themed notice and then deleted;
  both mutations use the same pacing/jitter and the option can be toggled in
  the Delete tab.
- **Bulldozer (per-channel persistent checkbox):** enter an age like `30m`,
  `2h30m`, `45s` (bare numbers mean minutes) and check **Enable Bulldozer for
  this channel**. Enabled state and timeout are saved locally per channel; it
  resumes automatically when you return to that channel, pauses for the
  previous channel, and never carries into another channel. Every 30 seconds it
  scans for and removes your messages in that channel older than the chosen
  age. Bulldozer always overwrites messages before deleting and uses at least
  3s edit pacing plus jitter on edits, deletes, page requests and its ~30–35s
  cycle interval, with the same rate-limit handling.
- **Logger tab:** captures actually deleted messages in real time (500-message
  buffer) with JSON export. Verifies DOM removals against server state and
  ignores re-renders, channel switches and virtualized unmounts.
- **Ghost tab:** detects actual deleted messages containing any real Discord
  mention—users, roles, `@everyone` or `@here`, regardless of target—and shows
  toast alerts with a deduplicated tracked list. Ignores plain-text/email @
  matches, author data attributes, edits/DOM re-renders, channel-navigation
  removals and virtualized unmounts.
- **Export tab:** automatically fills the current channel ID, reflects the
  automatically captured session token status, and exports channel history to
  HTML, JSON or TXT with configurable message limit.
- **Token tab:** automatic session token capture when the interface opens
  (works in Firefox without DevTools), account info, Detect, Copy and Clear.
- **About tab:** feature overview, license and attribution.
- **Responsive chrome:** horizontally scrollable tabs (scrollbar plus mouse-wheel/trackpad support) and a single X close button in the header.
- **Repositionable D++G toggle:** matches the original script's initial
  bottom-right position, translucent styling, and can be dragged anywhere
  (position is remembered locally). Panel remains draggable and supports
  minimize/close and Alt+D toggle.
- Removed upstream automatic-update URLs so this fork does not overwrite itself
  with the original script.

## Greasy Fork publication notes

- **Bulldozer is a per-channel checkbox:** enabling it for a channel saves the
  enabled state and timeout locally for that specific channel. Leaving and
  returning to the channel automatically restores it; switching to another
  channel pauses/does not carry it over.

## Tests

```sh
npm test
```

Mocked tests cover token capture success/failure, account lookup, API
error/rate-limit handling, paginated bulk deletion of only the target account's
messages, message filters, request pacing delays, stop/cancellation and critical
failure behavior and UI feature presence.

## Attribution and license

Original project:
https://greasyfork.org/en/scripts/569876-discord-plus-v1-bulk-delete-msg-logger-ghost-ping-export

Original author: 2pixel
Original version: 1.0.0
License: MIT (as declared by the original author)
