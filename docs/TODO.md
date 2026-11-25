# Branch TODO

- Branch: `feat/spirit-ui-sidebar-refinement`
- Parent: `feat/spirit`
- Goal: Refine the sidebar across its layout, components, store, and hooks.

## Current

- [ ] Review the remaining sidebar content and navigation item composition.

## Planned

- [ ] Refine `DockItem` and `NavIndicator` behavior, props, and styles.
- [ ] Review the sidebar and navigation store/type contracts.
- [ ] Refine the sidebar-related hooks and their subscriptions.

## Completed

- [x] Simplify the `Sidebar` JSX to an `aside` layout container and a `nav`
      navigation container, preserving all open/close animation behavior.
- [x] Review the sidebar boundaries in `MainLayout` and move navigation
      subscriptions into `Sidebar` while keeping `MainStage` unchanged.
- [x] Migrate `Sidebar` styles to `sidebarStyles` in `styles/workbench.ts`,
      remove its Tailwind classes, `memo`, and obsolete props contract.
- [x] Pass targeted ESLint, TypeScript, and full UI build validation.
- [x] Align the Rust opener and OS plugin crate versions with their npm packages
      (2.7.3 and 2.4.0) to fix the Tauri startup version mismatch. `cargo check`
      passes after retrying the registry download.
