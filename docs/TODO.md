# Branch TODO

- Branch: `feat/spirit-contract-crud`
- Parent: `feat/spirit`
- Goal: Migrate the frontend `update_enabled_models` and `connect_and_save_provider` chains onto generated contract bindings, remove their handwritten contracts, and verify both flows end to end.

## Current

- [ ] Verify provider connection success and failure, including form, key, and model state.

## Planned

- [ ] Verify provider connection success and failure, including form, key, and model state.
- [ ] Verify enabled-model updates and failure rollback end to end.
- [ ] Remove handwritten update/connect contract types that are no longer used.
- [ ] Update ROADMAP and close out the branch.

## Completed

- [x] Rebase onto `feat/spirit` after the reset contract migration (#58) was merged.
- [x] Extend generated bindings to `update_enabled_models` on the backend and regenerate the TypeScript contract.
- [x] Move the existing `updateEnabledModels` implementation into `services/api/provider/update.ts` without changing its behavior.
- [x] Migrate `update_enabled_models` to the generated command and rename the hook to `useUpdateEnabledModels` for command consistency.
- [x] Rename `useUpdateEnabledModels` to `useProviderModelUpdate` for Provider naming consistency.
- [x] Extend generated bindings to `connect_and_save_provider` on the backend and regenerate the TypeScript contract.
- [x] Remove the handwritten `UpdateEnabledModelsPayload` and `UpdateEnabledModelsResponse` contract types.
- [x] Move the existing `connectAndSaveProvider` implementation into `services/api/provider/connect.ts` without changing its behavior.
- [x] Remove the obsolete `crud.ts` and its unused `withErrorHandling` helper.
- [x] Migrate `connect_and_save_provider` to the generated command in the frontend API and hooks.
- [x] Remove the handwritten connect contract types and the unused `MutationResponse` interface.
- [x] Use the generated `ProviderId` in `ProviderItem` and preserve TBD markers for later component and store cleanup.
- [x] Export generated `commands` and `ProviderId` through the shared barrels and update bot API imports to stop at `@/features/shared`.
- [x] Remove the unused `eslint-import-resolver-typescript` dev dependency.
- [x] Upgrade `@napi-rs/cli` to 3.13.0 and verify the NAPI build.
- [x] Upgrade `eslint-plugin-import-x` to 4.20.4 and verify UI build and lint.
- [x] Upgrade pnpm to 12.31.0 and align the README badge.
- [x] Update the README pnpm badge to match the workspace package manager version.
- [x] Clarify squash PR merges for working branches into feature branches in AGENTS.md and its workflow diagram.
