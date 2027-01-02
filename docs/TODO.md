# Branch TODO

- Branch: `feat/spirit-lifecycle-components`
- Parent: `feat/spirit`
- Goal: Align the frontend with Rust lifecycle contracts and review Provider state and UI.

## Current

- [ ] Review the layout and styles of `LLMProviders` inside `SpiritPanel`.

## Planned

- [ ] Review the Provider title, list, and cards, then review `SpiritView`.
- [ ] Verify on desktop that reloading restores the connection indicator and enabled models for a saved, reachable Provider.
- [ ] Generate lifecycle event bindings and replace the handwritten event types and constants used by the listeners.
- [ ] Review how Provider stores and hooks manage lifecycle state and command results.
- [ ] Verify startup, manual refresh, overlapping requests, and failure events end to end.

## Completed

- [x] Export the Provider startup check and manual refresh commands through Tauri Specta and regenerate `bindings.ts`.
- [x] Migrate `check.ts` to generated commands and handle command results in `useProviderStartup` and `ProviderTitle`.
- [x] Guard lifecycle checks in Rust and log skipped requests with their own run IDs.
- [x] Include all six files under `features/bot/services/api` in Rstack formatting checks.
- [x] Remove unused `ProviderRecord` and `ProviderIssue` re-exports and stale `checkInFlight` comments.
- [x] Update seven UI dependencies and keep Motion 14 and TypeScript 6 within their consumers' peer ranges.
- [x] Update lifecycle progress in the roadmap and distinguish Spirit scope from other 0.0.1 work and post-release plans.
- [x] Read nested `status` and `error` payloads in Provider event handlers. Verified startup, failed refresh, and lifecycle errors with temporary regression tests.
- [x] Align the `SpiritPanel` function declaration with shell components and use `botColorTokens` for its background and border.
- [x] Map `vine.bangroubai` to `bosquet.light.submediant` and configure StyleX to resolve the direct theme import through `@/`.
- [x] Map `vine.shase` to `bosquet.light.barline` for the `0.09375rem` dashed border on `SpiritPanel`. Verified that `panelBorder` resolves to `#d9c7a9` in the production CSS.
