# Branch TODO

- Branch: `feat/spirit-lifecycle-components`
- Parent: `feat/spirit`
- Goal: Align the frontend with Rust lifecycle contracts and review Provider state and UI.

## Current

- [ ] Generate lifecycle event bindings and align frontend types, constants, and listeners with Rust payloads.
- [ ] Adapt the status and failure handlers to the nested `status` and `error` payloads.

## Planned

- [ ] Review how Provider stores and hooks manage lifecycle state and command results.
- [ ] Review the `SpiritPanel` components and `SpiritView`.
- [ ] Verify startup, manual refresh, overlapping requests, and failure events end to end.

## Completed

- [x] Export the Provider startup check and manual refresh commands through Tauri Specta and regenerate `bindings.ts`.
- [x] Migrate `check.ts` to generated commands and handle command results in `useProviderStartup` and `ProviderTitle`.
- [x] Guard lifecycle checks in Rust and log skipped requests with their own run IDs.
- [x] Include all six files under `features/bot/services/api` in Rstack formatting checks.
- [x] Remove unused `ProviderRecord` and `ProviderIssue` re-exports and stale `checkInFlight` comments.
- [x] Update seven UI dependencies and keep Motion 14 and TypeScript 6 within their consumers' peer ranges.
- [x] Update lifecycle progress in the roadmap and distinguish Spirit scope from other 0.0.1 work and post-release plans.
