# game-player-flow Specification

## Purpose

Describes the webapp game player's client-side flow: orphan-session handling, behaviour on signalling loss and server-error dialogs. Shared contracts and system context live in the `yag-specs` store.

## Requirements

### Requirement: Client orphan-session handling
Before playing, webapp SHALL send `getSessions`:
- **No sessions:** enter fullscreen and send `createSession`.
- **More than one:** only log, leaving the Play button visible.
- **Exactly one:** show a resume dialog:
  - Resume on a `paused` session sends `createSession` for its app.
  - Resume on an `active` session sends `endSession{soft:true}`, then `createSession` when `sessionEnded` arrives.
  - Resume on a `pending`, `closed` or null session enters fullscreen and "Connecting" and sends nothing.
  - Close sends `endSession` (hard), then `createSession` for the current game.
Owner: webapp · [Confirmed] · Evidence: webapp `src/games/game-player.tsx:150-157,185-204,475-494`. Issue: X-14.

#### Scenario: Orphan in pending state
- **WHEN** the only orphan is `pending` and the user clicks Resume
- **THEN** the UI stays on "Connecting"

### Requirement: Client behaviour on signalling loss
When the signalling socket closes, webapp's channel SHALL close all consumer sessions. During play, the player's `closed` handler SHALL then exit fullscreen, and the fullscreen handler SHALL reload the page. Separately, gstwebrtc-api SHALL schedule a new channel after 2500 ms; that does not restore any session and adds another producers listener.
Owner: webapp · [Confirmed] · Evidence: webapp `src/webrtc/com-channel.js` `onclose`, `gstwebrtc-api.js:301-316`, `src/games/game-player.tsx:114-128,222-241,321-325`. Issue: X-27.

#### Scenario: Network drop mid-game
- **WHEN** the signalling socket drops during an active stream
- **THEN** sigsvc pauses the session (consumer disconnect) and the page reloads, so the next Play finds a paused orphan

### Requirement: webapp shows dialogs only for codes 1404, 1409 and 1429
webapp SHALL show a blocking dialog, and reload the page on OK, only for sigsvc codes 1404 ("Game Session Not Found"), 1409 ("Service Unavailable") and 1429 ("Too Many Game Sessions"). Other signalling errors SHALL be logged and reported to analytics without changing the UI. HTTP fetch failures SHALL be shown as empty results, "signed out", or a 404 page; only the profile PATCH throws.
Owner: webapp · Producers: sigsvc, webapi · [Confirmed] · Evidence: webapp `src/games/server-error.tsx:11-31`, `game-player.tsx:164-183`, `user-profile-hooks.ts:54-103`.

#### Scenario: Same-app conflict
- **WHEN** yagsvc returns 409 `session-conflict` to a create
- **THEN** the user sees "Service Unavailable"
