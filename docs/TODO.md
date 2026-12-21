# Branch TODO

- Branch: `feat/spirit-bot-settings`
- Parent: `feat/spirit`
- Goal: Review and refine the Spirit settings panel and its provider configuration flow.

## Current

- [ ] Focus on reviewing and refining the Spirit settings panel.

## Planned

- [ ] Review and update outdated dependencies.
- [ ] Review and organize the development documentation.

## Completed

- [x] Migrated `simple-import-sort/exports` from ESLint to RSLint for every `**/index.ts`, verified equivalent autofix behavior, and added the required `ESLintPlugin` type assertion.
- [x] Sorted all barrel exports and normalized redundant comments, path headers, and the validators path typo while preserving the intended public API.
- [x] Verified the final RSLint configuration across 223 files with 78 rules, alongside the full UI lint and build.
