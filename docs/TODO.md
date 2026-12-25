# Branch TODO

- Branch: `feat/spirit-contract-reset`
- Parent: `feat/spirit`
- Goal: Move the frontend `reset_provider` chain onto the generated contract bindings and settle the adapter pattern for the remaining chains.

## Current

- [ ] Remove unused dependencies and verify the application.

## Planned

- [ ] Revisit `@napi-rs/cli` and `eslint-plugin-import-x` when more diff budget is available.
- [ ] Evaluate the Motion 15 upgrade separately.
- [ ] Upgrade TypeScript after `typescript-eslint` supports it.

## Completed

- [x] Rebase onto `feat/spirit` after the contract generation pilot (#57) was merged.
- [x] Align `@tauri-apps/api` with `tauri` 2.13.
- [x] Remove the redundant `@tauri-apps/api` declaration from `apps/desktop` after verifying dev startup and UI build without it.
- [x] Call the generated `commands.resetProvider` from `services/api/provider/reset.ts` and consume its result-shaped return value in `useProviderReset`.
- [x] Keep the API layer as a thin generated-command wrapper and let the reset hook consume the generated result directly.
- [x] Export the generated `ProviderId` through the shared barrels.
- [x] Remove the handwritten `reset_provider` contract types.
- [x] Verify the reset flow end to end for both success and failure.
- [x] Update low-risk dependencies and verify UI build, lint, and formatting.
- [x] Update `eslint`, `stylelint`, `typescript-eslint`, and `lucide-react` within the diff budget and verify UI checks.
