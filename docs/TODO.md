# Branch TODO

- Branch: `feat/spirit-hooks-settings`
- Parent: `feat/spirit`
- Goal: Review RSLint migration, keyboard shortcut hooks, and SettingsModal boundaries.

## Current

- [ ] Verify and migrate `@typescript-eslint/consistent-type-imports` with inline type imports.

## Planned

- [ ] Review keyboard shortcut hooks and refine their dependency contracts.
- [ ] Review SettingsModal JSX, state, styles, and settings constants.

## Completed

- [x] Migrate `react-hooks/rules-of-hooks` to RSLint, unify all five rules across UI TS/TSX files, and enforce sorted keys in RSLint and Rsbuild configs.
- [x] Migrate six supported `import-x` rules to RSLint with tsconfig alias resolution and equivalence probes; keep `import-x/no-rename-default` in ESLint.
