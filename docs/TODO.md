# Branch TODO

- Branch: `feat/spirit-contract-crud`
- Parent: `feat/spirit`
- Goal: Migrate the frontend `update_enabled_models` and `connect_and_save_provider` chains onto generated contract bindings, remove their handwritten contracts, and verify both flows end to end.

## Current

- [ ] Extend generated bindings to `connect_and_save_provider` and migrate its API and hooks.

## Planned

- [ ] Verify enabled-model updates and failure rollback end to end.
- [ ] Extend generated bindings to `connect_and_save_provider` and migrate its API and hooks.
- [ ] Verify provider connection success and failure, including form, key, and model state.
- [ ] Remove handwritten update/connect contract types that are no longer used.
- [ ] Update ROADMAP and close out the branch.

## Completed

- [x] Rebase onto `feat/spirit` after the reset contract migration (#58) was merged.
- [x] Extend generated bindings to `update_enabled_models` on the backend and regenerate the TypeScript contract.
- [x] Move the existing `updateEnabledModels` implementation into `services/api/provider/update.ts` without changing its behavior.
- [x] Migrate `update_enabled_models` to the generated command and rename the hook to `useUpdateEnabledModels` for command consistency.
- [x] Update the README pnpm badge to match the workspace package manager version.
- [x] Clarify squash PR merges for working branches into feature branches in AGENTS.md and its workflow diagram.
