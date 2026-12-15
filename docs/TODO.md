# Branch TODO

- Branch: `feat/spirit-hooks-settings`
- Parent: `feat/spirit`
- Goal: Review RSLint migration, keyboard shortcut hooks, and SettingsModal boundaries.

## Current

- [ ] Continue verifying and migrating remaining ESLint Core rules to RSLint.

## Planned

- [ ] Review keyboard shortcut hooks and refine their dependency contracts.
- [ ] Review SettingsModal JSX, state, styles, and settings constants.

## Completed

- [x] Migrate `react-hooks/rules-of-hooks` to RSLint, unify all five rules across UI TS/TSX files, and enforce sorted keys in RSLint and Rsbuild configs.
- [x] Migrate six supported `import-x` rules to RSLint with tsconfig alias resolution and equivalence probes; keep `import-x/no-rename-default` in ESLint.
- [x] Migrate two TypeScript import rules and six ESLint Core rules to RSLint, fixing two type-only side-effect imports in bot hooks.
