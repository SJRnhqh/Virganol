# Branch TODO

- Branch: `feat/spirit-bot-settings`
- Parent: `feat/spirit`
- Goal: Review and refine the Spirit settings panel and its provider configuration flow.

## Current

- [ ] Review and refine the remaining Spirit provider settings content.

## Planned

- [ ] Extend the generated contract to the remaining provider commands and register commands from the same list instead of `generate_handler!`.
- [ ] Migrate the frontend `reset_provider` call and handwritten contract types to the generated bindings.
- [ ] Align `@tauri-apps/api` with `tauri` 2.13 to clear the Tauri version mismatch reported by `pnpm dev`.
- [ ] Review and update outdated dependencies.
- [ ] Review and organize the development documentation.

## Completed

- [x] Simplified the Spirit settings outer shell to one root container, removed redundant sizing and shadow, standardized its padding, radius, and dashed border, inlined the named border/background colors, removed their unused CSS token mappings, and verified the UI build.
- [x] Migrated `simple-import-sort/exports` from ESLint to RSLint for every `**/index.ts`, verified equivalent autofix behavior, and added the required `ESLintPlugin` type assertion.
- [x] Sorted all barrel exports and normalized redundant comments, path headers, and the validators path typo while preserving the intended public API.
- [x] Verified the final RSLint configuration across 223 files with 78 rules, alongside the full UI lint and build.
- [x] Enabled `js.configs.recommended` and `ts.configs.recommended` in RSLint, removed five TypeScript and 44 JavaScript duplicate handwritten rules, and verified the five duplicate rules with targeted fixtures.
- [x] Simplified ESLint to `tseslint.configs.base` plus React configurations, removed the JavaScript/TypeScript recommended presets and the long list of disabling overrides, while preserving TypeScript parsing and project-specific checks.
- [x] Kept `no-undef` disabled and removed its temporary globals workaround; verified 223 files with 114 RSLint rules, the full UI lint, and the UI build.
- [x] Proved ESLint/RSLint diagnostic equivalence for import declarations, empty statements, dynamic imports, named/all export attributes, and valid re-exports, including matching messages and source locations with no false positives.
- [x] Migrated index-specific `no-restricted-syntax` checks to RSLint, removed duplicate ESLint barrel and shared-syntax coverage while preserving non-barrel checks, and added the bilingual `Index barrel syntax rules` JSDoc.
- [x] Verified the migrated syntax configuration across 223 files with 115 RSLint rules, the full UI lint, and the UI build.
- [x] Started the RStack fmt migration by moving `semi` from oxfmt to `apps/ui/rstack.config.ts`, adding a view-only `ignorePatterns` whitelist, and confirming that only the two view files are checked.
- [x] Installed `rstack` in the UI package, added `.rstack/` to `.gitignore`, and verified oxfmt/RStack formatting checks, the full UI lint, and the UI build.
- [x] Migrated all oxfmt formatting options and the complete shell/view whitelist to RStack fmt, accepted the single-line ModuleId union, removed the oxfmt config and dependency, and switched `format` / `format:check` to RStack only.
- [x] Simplified Zed TypeScript and TSX settings to use RStack as an external formatter on save, verified the stdin formatting command and all 78 whitelisted source files plus the three UI config files.
- [x] Piloted Rust-to-TypeScript contract generation with Tauri Specta on the `reset_provider` chain: derived `specta::Type` on its request, response, and error types, declared the exported commands in `invoke.rs`, and exported `bindings.ts` from `container/contract.rs` at debug startup only.
- [x] Excluded the generated bindings from ESLint and RSLint, silenced the Zed ESLint ignored-file warning, and verified that the release binary contains no export logic, alongside the Rust checks, the UI lint, and the UI type check.
