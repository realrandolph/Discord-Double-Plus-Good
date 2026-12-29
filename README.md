# Discord Double Plus Good

A fork of Discord Plus+ V1 focused on reliable personal-account message
cleanup and automatic session capture.

- **One-button bulk deletion:** clicking **Delete all my messages in this
  channel** scans the entire current channel/DM and deletes every message
  authored by the currently logged-in account. Deletion uses the captured
  current session token, shows live progress, supports stopping cleanly, obeys
  Discord rate limits, stops on authentication/permission/security failures,
  and never deletes messages from other authors.
- **Automatic session capture:** when the plugin interface opens, it captures
  the session token and available account/channel/server context in memory
  from page context (localStorage, webpack module store, fetch/XHR/gateway
  hooks) and completes missing account lookup automatically. It works in
  Firefox without needing DevTools open.
- **Local data package import/export:** import messages JSON/CSV files from
  Discord's official data package in the browser, review/filter them locally,
  and export HTML/JSON/TXT without making network requests.
- **Privacy:** credentials stay in memory, are not logged or persisted, and are
  cleared when the panel closes (unless deletion is running). Requests omit
  browser cookies.
- Removed upstream automatic-update URLs so this fork does not overwrite itself
  with the original script.

## Tests

```sh
npm test
```

Mocked tests cover token capture success/failure, account lookup, API
error/rate-limit handling, paginated bulk deletion of only the current
account's messages, stop/cancellation and critical failure behavior, CSV/JSON
data package import and local export escaping.

## Attribution and license

Original project:
https://greasyfork.org/en/scripts/569876-discord-plus-v1-bulk-delete-msg-logger-ghost-ping-export

Original author: 2pixel
Original version: 1.0.0
License: MIT (as declared by the original author)
