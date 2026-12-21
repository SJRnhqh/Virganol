# Branch TODO

- Branch: `feat/spirit-features-bot`
- Parent: `feat/spirit`
- Goal: Review and refine the features layer from its public entry points, covering bot and shared modules.

## Current

- [ ] Review the public exports of the features layer and establish a unified boundary and refinement baseline.

## Planned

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
