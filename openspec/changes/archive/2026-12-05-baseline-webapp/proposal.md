# Proposal: Baseline webapp repo-local specs

## Why

yag.im keeps shared architecture and cross-service contracts in the OpenSpec store `yag-specs`, which this repository references. This change gives `webapp` its own baseline for behaviour that only `webapp` owns. The requirements move unchanged from the store (store change `move-repo-internal-requirements`), so each one exists in exactly one place.

## What Changes

- Add 6 requirements describing current `webapp`-internal behaviour, including known defects. Those defects cite `X-nn` from the store's `ISSUES.md`.
- No code changes.

## Capabilities

### New Capabilities

- `game-player-flow`: Describes the webapp game player's client-side flow: orphan-session handling, behaviour on signalling loss and server-error dialogs.
- `input-capture`: Describes webapp-side input capture details that are not part of the shared input contract: Escape handling and absence of gamepad forwarding.
- `profile-sync`: Describes how webapp keeps the signed-in user's profile consistent across browser tabs.

### Modified Capabilities

None.

## Impact

- Specs only. Store capabilities relevant to `webapp` remain in `yag-specs`; use `openspec list --specs --store yag-specs` to see them.
