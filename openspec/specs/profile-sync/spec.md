# profile-sync Specification

## Purpose

Describes how webapp keeps the signed-in user's profile consistent across browser tabs. Shared contracts and system context live in the `yag-specs` store.

## Requirements

### Requirement: Profile changes sync across tabs
After a successful profile mutation, webapp SHALL broadcast `{type:'updated', profile}` on `BroadcastChannel('user-profile-sync')`. Receiving tabs SHALL update their cached profile and invalidate their "my stuff" lists. Because webapi returns no body, webapp SHALL merge the change locally.
Owner: webapp · [Confirmed] · Evidence: webapp `src/account/user-profile-hooks.ts:9-28,91-103,149-174`. Issue: X-13.

#### Scenario: Favourite toggled in one tab
- **WHEN** a user toggles a favourite in tab A
- **THEN** tab B shows the change without refetching
