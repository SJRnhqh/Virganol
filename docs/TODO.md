# Branch TODO

- Branch: `feat/spirit-features-bot`
- Parent: `feat/spirit`
- Goal: Review and refine the features layer from its public entry points, covering bot and shared modules.

## Current

- [ ] Review the public exports of the features layer and establish a unified boundary and refinement baseline.

## Planned

- [ ] Reassess the remaining dependency updates after budget and peer compatibility allow, including Tauri API/Rust synchronization, motion, and TypeScript.
- [ ] Investigate the macOS DMG packaging failure caused by Finder/AppleScript error -10006; application compilation and the `.app` bundle already succeed.
- [ ] Design and implement the SpiritView workbench interaction behind the new public view contract.
- [ ] Audit the `cards/` directory as the core focus of the component-layer review.
- [ ] Verify SpiritPanel and LLMProviders visual parity in the real settings window and resolve the retained `TBD` markers.
- [ ] Refine the `features/bot` layer along its public entry points and dependency chains.
- [ ] Refine the `features/shared` layer and clarify its shared contracts and dependency boundaries.

## Completed

- [x] Added the bilingual "萃灵设置面板" JSDoc to `SpiritPanel`.
- [x] Migrated the outer SpiritPanel Tailwind classes to StyleX in `features/bot/styles/settings.ts`, preserving layout, responsive spacing, border, background, and shadow values.
- [x] Added `features/bot/styles/index.ts` as the style entry and updated `SpiritPanel` to consume it through `@/features/bot/styles`.
- [x] Extended StyleX ESLint coverage to feature-owned styles and verified the migration with ESLint and a UI build.
- [x] Added the bilingual "萃灵供应商设置" JSDoc to `LLMProviders`.
- [x] Migrated the LLMProviders root and list container styles to StyleX in `features/bot/styles/settings.ts` and exported them through `@/features/bot/styles`.
- [x] Removed redundant export-label comments from the bot component barrels along the SpiritPanel and LLMProviders export chain.
- [x] Added the bilingual "供应商标题" and "供应商列表" JSDoc to `ProviderTitle` and `ProviderList`.
- [x] Migrated ProviderTitle styles to `providerTitleStyles`, including its status icon and refresh interaction states.
- [x] Migrated ProviderList item dividers to `providerListStyles`, restoring separators for every non-last item.
- [x] Ordered the title styles before the list styles in `features/bot/styles/settings.ts` and the bot style entry.
- [x] Removed the redundant export-label comment from the provider content barrel.
- [x] Added the bilingual "供应商项" and "供应商卡片" JSDoc to `ProviderItem` and `ProviderCard`.
- [x] Marked `ProviderItem` with a `TBD` for the upcoming cards-directory component review.
- [x] Removed the redundant export-label comment from the cards barrel.
- [x] Removed the early BotDashboard, welcome/chat views, input and agent-selector components, mock bot store, dedicated hooks, and agent UI configuration without changing the Provider settings or startup chains.
- [x] Removed the obsolete welcome and botinput theme tokens belonging to the early chat prototype.
- [x] Replaced the BotDashboard public export with an empty `SpiritView` under `features/bot/view`, including the "工作台的萃灵视图" JSDoc and a dedicated view barrel.
- [x] Verified that no early chat prototype references remain and that the full UI lint and build pass without wiring `ModuleStage` to the new view yet.
- [x] Added `apps/ui/src/features/bot/view/**` to the oxfmt allowlist so the new SpiritView and its barrel are covered by formatting checks.
- [x] Migrated the five StyleX definition rules from ESLint to a dedicated RSLint third-party plugin entry while preserving the existing `src/styles` and `features/**/styles` scopes.
- [x] Added global `stylex/no-conflicting-props` coverage plus `stylex/no-unused` and `stylex/enforce-extension` checks, with no violations found and no automatic fixes applied.
- [x] Verified the final RSLint configuration across 223 files with 77 rules, alongside the full UI lint, Stylelint, and UI build.
- [x] Updated ten dependencies: pnpm 12.30.1, oxfmt 0.83.0, commitlint packages 21.3.0, @napi-rs/cli 3.12.0, @tauri-apps/cli 2.13.1, @types/node 26.6.12, lucide-react 1.94.0, stylelint-order 9.0.0, and typescript-eslint 8.76.0.
- [x] Kept @tauri-apps/api 2.12.5 aligned with the Rust runtime and excluded motion and TypeScript updates with peer conflicts; deferred the other remaining updates because of the diff budget.
- [x] Verified the final update set at 140,864 diff characters (93.9% of the 150,000 budget), with repository tests passing and UI plus Tauri `--no-bundle` builds succeeding.
