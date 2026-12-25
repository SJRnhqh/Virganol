# Branch TODO

- Branch: `feat/spirit-contract-reset`
- Parent: `feat/spirit`
- Goal: Move the frontend `reset_provider` chain onto the generated contract bindings and settle the adapter pattern for the remaining chains.

## Current

- [ ] Rebase onto `feat/spirit` once the contract generation pilot (#57) is merged.

## Planned

- [ ] Call the generated `commands.resetProvider` from `services/api/provider/crud.ts` and handle its result-shaped return value.
- [ ] Settle how the API layer adapts generated results for the existing hooks.
- [ ] Remove the handwritten `reset_provider` contract types.
- [ ] Align `@tauri-apps/api` with `tauri` 2.13.
- [ ] Verify the reset flow end to end for both success and failure.

## Completed
