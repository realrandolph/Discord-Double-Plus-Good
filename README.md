# Discord Double Plus Good

A fork of Discord Plus+ V1 focused on safe, supported workflows. The original
bulk-delete automation for personal accounts has been removed. The userscript
now provides:

- **Authorized server moderation (bot):** verify a runtime-supplied Discord
  application bot token, check server/channel permissions using documented
  endpoints, preview the latest 100 messages with optional filters, and delete
  only explicitly selected messages after review and confirmation. Stops on
  authentication, permission, security or other request failures and obeys
  Discord rate limits. Bot tokens stay in memory, are never embedded in the
  script, and requests omit browser cookies.
- **Personal cleanup (manual):** no personal-account automated deletion and no
  personal-token API requests. Clear guidance directs users to delete messages
  manually in Discord, optionally after reviewing a local data-package import.
- **Local data package import/export:** import messages JSON/CSV files from
  Discord's official data package in the browser, review/filter them locally,
  and export HTML/JSON/TXT without requesting credentials or making network
  requests.
- **Automatic session capture:** when the plugin interface opens, it captures
  the current Discord session token plus available account/channel/server
  context in memory from page context (localStorage, webpack module store,
  fetch/XHR/gateway hooks). It works in Firefox without needing DevTools open.
  Captured credentials are not used for automated personal-account requests,
  logged, persisted or sent anywhere.
- Removed upstream automatic-update URLs so this fork does not overwrite itself
  with the original script.

## Tests

```sh
npm test
```

Mocked tests cover token capture success/failure, permission checks, API
error/rate-limit handling, deletion cancellation/stop behavior, CSV/JSON data
package import and local export escaping.

## Attribution and license

Original project:
https://greasyfork.org/en/scripts/569876-discord-plus-v1-bulk-delete-msg-logger-ghost-ping-export

Original author: 2pixel
Original version: 1.0.0
License: MIT (as declared by the original author)
