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
  **Fetch/Search delay** sliders (conservative defaults), randomized jitter on
  all paced operations (deletes, search/history/export page requests, 429
  retries and pre-emptive cooldowns), rate-limit header handling, 429 retry
  buffering, automatic runtime increase of delete/fetch/search delays whenever
  a rate limit is hit, 202 search-index warm-up retries, explicit success/failure
  logging, Scanned/Deleted/Failed counters and Stop control. By default each
  message is first edited down to the single character `.` and then deleted;
  both mutations use the same pacing/jitter and the option can be toggled in
  the Delete tab.
- **Logger tab:** captures messages removed from the Discord DOM in real time
  (500-message buffer) with JSON export.
- **Ghost tab:** detects actual deleted messages containing any real Discord
  mention—users, roles, `@everyone` or `@here`, regardless of target—and shows
  toast alerts with a deduplicated tracked list. Ignores plain-text/email @
  matches, edits/DOM re-renders and channel-navigation removals.
- **Export tab:** automatically fills the current channel ID, reflects the
  automatically captured session token status, and exports channel history to
  HTML, JSON or TXT with configurable message limit.
- **Token tab:** automatic session token capture when the interface opens
  (works in Firefox without DevTools), account info, Detect, Copy and Clear.
- **Local tab:** imports Discord's official data package JSON/CSV files for
  local review and HTML/JSON/TXT export without network requests.
- **About tab:** feature overview, license and attribution.
- **Responsive chrome:** horizontally scrollable tabs (scrollbar plus mouse-wheel/trackpad support) and a single X close button in the header.
- **Repositionable DDPG toggle:** matches the original script's initial
  bottom-right position, translucent styling, and can be dragged anywhere
  (position is remembered locally). Panel remains draggable and supports
  minimize/close and Alt+D toggle.
- Removed upstream automatic-update URLs so this fork does not overwrite itself
  with the original script.

## Tests

```sh
npm test
```

Mocked tests cover token capture success/failure, account lookup, API
error/rate-limit handling, paginated bulk deletion of only the target account's
messages, message filters, request pacing delays, stop/cancellation and critical
failure behavior, CSV/JSON data package import, export escaping and UI feature
presence.

## Attribution and license

Original project:
https://greasyfork.org/en/scripts/569876-discord-plus-v1-bulk-delete-msg-logger-ghost-ping-export

Original author: 2pixel
Original version: 1.0.0
License: MIT (as declared by the original author)
