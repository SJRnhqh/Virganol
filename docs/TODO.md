# Branch TODO

- Branch: `feat/spirit-lifecycle-components`
- Parent: `feat/spirit`
- Goal: Finish lifecycle contract generation and review the Provider component layer.

## Current

- [ ] Generate lifecycle event contracts and align frontend listeners and handlers with Rust payloads.

## Planned

- [ ] Verify startup, manual refresh, overlapping requests, and failure events end to end.
- [ ] Review the `SpiritPanel` component layer.

## Completed

- [x] Export the Provider startup check and manual refresh commands through Tauri Specta and regenerate `bindings.ts`.
- [x] Migrate `check.ts` to generated commands and handle command results in `useProviderStartup` and `ProviderTitle`.
- [x] Guard lifecycle checks in Rust and log skipped requests with their own run IDs.
- [x] Include all six files under `features/bot/services/api` in Rstack formatting checks.
