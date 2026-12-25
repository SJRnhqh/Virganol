# Branch TODO

- Branch: `feat/spirit-contract-reset`
- Parent: `feat/spirit`
- Goal: Move the frontend `reset_provider` chain onto the generated contract bindings and settle the adapter pattern for the remaining chains.

## Current

- [ ] Remove the handwritten `reset_provider` contract types.

## Planned

- [ ] Verify the reset flow end to end for both success and failure.

## Completed

- [x] Rebase onto `feat/spirit` after the contract generation pilot (#57) was merged.
- [x] Align `@tauri-apps/api` with `tauri` 2.13.
- [x] Call the generated `commands.resetProvider` from `services/api/provider/reset.ts` and consume its result-shaped return value in `useProviderReset`.
- [x] Keep the API layer as a thin generated-command wrapper and let the reset hook consume the generated result directly.
- [x] Export the generated `ProviderId` through the shared barrels.
