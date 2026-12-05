# input-capture Specification

## Purpose

Describes webapp-side input capture details that are not part of the shared input contract: Escape handling and absence of gamepad forwarding. Shared contracts and system context live in the `yag-specs` store.

## Requirements

### Requirement: Escape key handling
On an Escape keydown, webapp SHALL send `KeyPress`, followed by a synthetic `KeyRelease` 100 ms later. Further Escape keydowns SHALL be ignored until another key's keydown or the Escape keyup. The Escape keyup SHALL send nothing. All key events SHALL be prevented from reaching the page.
Owner: webapp · [Confirmed] · Evidence: webapp `remote-controller.js:355-413`.

#### Scenario: Long-press Escape to leave fullscreen
- **WHEN** a user holds Escape
- **THEN** the game sees a single short Escape press

### Requirement: No gamepad input
webapp SHALL NOT send gamepad input to the game. It SHALL only report `gamepad_connected` and the first gamepad interaction (`input_first_interaction` with `input_type:'gamepad'`) to analytics.
Owner: webapp · [Confirmed] · Evidence: webapp `src/games/game-player.tsx:377-405`.

#### Scenario: Gamepad connected
- **WHEN** a user connects a gamepad and presses buttons
- **THEN** no gamepad event reaches the game
