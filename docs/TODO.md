# Branch TODO

- Branch: `feat/spirit-lifecycle-components`
- Parent: `feat/spirit`
- Goal: Finish lifecycle contract generation and review the Provider component layer.

## Current

- [ ] Review and migrate `check.ts` to generated commands, preserving shared in-flight checks and error handling.

## Planned

- [ ] Generate lifecycle event contracts and align frontend listeners and handlers with Rust payloads.
- [ ] Review the `SpiritPanel` component layer.

## Completed

- [x] Export the Provider startup check and manual refresh commands through Tauri Specta and regenerate `bindings.ts`.
