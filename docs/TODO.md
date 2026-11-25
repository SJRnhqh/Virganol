# Branch TODO

- Branch: `feat/spirit-ui-sidebar-refinement`
- Parent: `feat/spirit`
- Goal: Refine the sidebar across its layout, components, store, and hooks.

## Current

- [ ] Review the sidebar boundaries in `MainLayout`.

## Planned

- [ ] Refine the sidebar component structure, props, and styles.
- [ ] Review the sidebar and navigation store/type contracts.
- [ ] Refine the sidebar-related hooks and their subscriptions.

## Completed

- [x] Align the Rust opener and OS plugin crate versions with their npm packages
      (2.7.3 and 2.4.0) to fix the Tauri startup version mismatch. `cargo check`
      passes after retrying the registry download.
