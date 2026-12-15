# Branch TODO

- Branch: `feat/spirit-ui-sidebar-refinement`
- Parent: `feat/spirit`
- Goal: Refine the sidebar across its layout, components, store, and hooks.

## Current

- [ ] Evaluate the remaining fully supported `import-x` rules for gradual
      RSLint migration.

## Planned

## Completed

- [x] Update `ROADMAP.md` to reflect completed shell boundaries and RSLint
      adoption, removing stale Sidebar/NavId/activeId tasks.

- [x] Complete the refined allowlist review across layouts, Header, Workbench,
      icons, store, lib/platform, constants, and shared types; full format
      checks, UI lint, and build pass.

- [x] Standardize style destructuring across `MainLayout` and all Header
      components; full format checks, UI lint, and build pass.

- [x] Upgrade `@rslint/core` to 0.11.1 for expanded TypeScript 6 API support,
      performance improvements, directive parsing, and rule correctness fixes;
      RSLint, UI build, and full repository tests pass, with the branch diff at
      146,561 characters remaining under the 150,000-character budget.

- [x] Upgrade `@rsbuild/core` to 2.3.10 and `@rsbuild/plugin-tailwindcss` to
      2.0.5; full format checks, UI lint, build, and repository tests pass.

- [x] Expand oxfmt and ESLint refined scopes to the entire
      `components/workbench/**` tree and add the `DevelopingView` return type;
      full format checks, UI lint, and build pass.

- [x] Simplify `DevelopingView` to style-destructured composition and a minimal
      flex root, removing padding, container queries, wrapping, and column gap;
      validate UI lint and build.

- [x] Consolidate `ModuleBrewingCaskIcon` with private `BrewingBubblesIcon`,
      self-owned Grid/relative positioning, semantic `seal`, and three phased
      Circle bubbles with shared keyframes and palette tokens; validate UI lint
      and build.

- [x] Split the developing scene into view-managed composition and two workbench
      icons, with store-connected `ModuleBrewingCaskIcon` and independent
      `BrewingBubblesIcon`; simplify style boundaries and validate UI lint and
      build.

- [x] Replace the placeholder composition with a custom `HollowBrewingCask`,
      store-connected `DevelopingViewIcon`, private `ModuleBrewingCask`, and
      Lucide Bubbles; simplify `DevelopingView` and `ModuleStage`, allow icons
      to consume the navigation store, and validate UI lint and build.

- [x] Settle `DevelopingView` as an acceptable brewing composition with a
      standalone 24px Barrel, one randomized rising bubble, shared sizing,
      reduced-motion support, and Vine/Bosquet/color-token layering; use
      DOM-driven iteration updates to avoid extra React renders, with full UI
      lint and build passing.

- [x] Replace the `DevelopingView` title and Rocket with a centered module icon,
      a two-line tagline, and an inline Barrel with three staggered rising
      bubbles; simplify the root and icon styles, rename the accent token,
      support reduced motion, and pass full UI lint and build.

- [x] Simplify `ModuleStage` to a single unkeyed `main`, remove its enter
      animation and redundant layout declarations, and inherit the default
      foreground from `MainWorkbench`; full UI lint and build pass.

- [x] Ignore `dev/resources/logos/` and `dev/resources/plugins/` so locally
      managed logo and plugin assets stay out of version control.

- [x] Migrate `DevelopingView` to StyleX with semantic `fg` and
      `developingRocket` tokens and CSS keyframes, pass `moduleId` from
      `ModuleStage` for internal icon resolution, and align its workbench
      documentation; full UI lint and build pass.

- [x] Extract a private `ModuleIdProps` in the types layer and expose
      `DockItemProps` and `DevelopingViewProps` as semantic aliases through the
      types barrels.

- [x] Add bilingual field documentation to `DockItemProps.moduleId` and
      `WindowControlsProps.isMaximized`, matching the `types/state` standard;
      targeted oxfmt and ESLint checks pass.

- [x] Migrate `ModuleStage` layout and its keyed enter animation to StyleX,
      consolidate the JSX into a single `main`, and inline the keyframes; full
      UI lint, format checks, and build pass.

- [x] Decouple `ModuleStage` from feature implementations, temporarily render
      `DevelopingView` for every module including `spirit`, inline the minimal
      view composition with `activeModuleId`, and retain only module identity
      and icon contracts; targeted ESLint and UI build pass.

- [x] Add `manor` as the eighth module with a `Castle` icon, registering its
      identifier, module tuple, and icon mapping so it becomes the default
      landing module; full format checks, UI lint, and build pass.
- [x] Complete the first-pass Dock refinement by adding the entire dock
      directory to the oxfmt and ESLint refined scopes, formatting its
      components, and removing redundant closed overflow from the borderless
      capsule; full format checks, UI lint, and build pass.
- [x] Remove unused Sidebar and Header CSS variable declarations and their
      Tailwind mappings after the StyleX token migration; full UI lint and
      build pass.
- [x] Inset `DockMark` by 1px on both sides to compensate for the borderless
      capsule while preserving the compact geometry; no premature shared style
      abstraction is introduced, and full UI lint and build pass.
- [x] Finalize compact Dock geometry with 40px items, 16px icons, 12px gaps,
      16px block padding, 20px capsule radii, and synchronized 24px Mark
      height/52px offsets; remove navigation width and all completed geometry
      TBDs, with full UI lint and build passing.
- [x] Merge `NavigationDock` into root/navigation layers, use grid for root
      and navigation alignment, remove the capsule border and obsolete shrink
      logic, rename side variants to `dockedLeft`/`capsuleLeft`/`capsuleRight`,
      and tokenize `dockBg`; paired Chromium/WKWebView geometry checks pass,
      with full UI lint and build passing.
- [x] Streamline `NavigationDock` conditionals and styles, consolidate
      transitions and borders, use grid for dock centering, and replace extra
      closed transforms with root width/overflow; paired Chromium/WKWebView
      experiments guide the removals, with full UI lint and build passing.
- [x] Simplify `NavigationDock` root/dock styles with open-state defaults,
      removing redundant layout fields and the empty opacity variant, and
      renaming `rootClosed` to `closed`; paired Chromium/WKWebView experiments
      validate the layout and overflow decisions, with full UI lint and build
      passing.
- [x] Rename the supporting Bosquet roles to `melody`/`harmony`/`bass` and
      `pad`, and align the light/dark role contracts with commented
      `pine.white` placeholders for dark `subdominant` and `mediant`; UI build
      passes.
- [x] Add Vine `piaoxiang` (`#a4c2a8`) as `bosquet.light.mediant`, use it for
      `dockBgHover`, and align background token naming with
      `dockBgActive`/`dockBgHover`; UI build passes.
- [x] Add Vine `ailv` (`#cad3c3`) as `bosquet.light.subdominant`, use it for
      the default dock icon, and rename the dock foreground tokens to
      `dockIcon`/`dockIconActive`/`dockIconHover`; UI build passes.
- [x] Adopt `@rslint/core` 0.11.0 with an `rslint.config.ts` covering all
      frontend TS/TSX files, integrate `rslint .` into UI lint and CI, and
      migrate `import/first`, `import/newline-after-import`,
      `import/no-useless-path-segments`, and `no-useless-rename` with matching
      diagnostics and autofix behavior.
- [x] Split `NavigationDock` and `DockToggleButton` store selectors while
      preserving `DockItem`'s derived `isActive` subscription; paired WKWebView
      and Chromium trials confirm identical commits and lower selector overhead,
      with declarations ordered by JSX consumption.
- [x] Move `DockItemProps` into `types/props/workbench.ts`, standardize the
      `moduleId` contract with bilingual documentation, and add `types/props`
      to the oxfmt and ESLint allowlists; UI build, targeted ESLint, and format
      checks pass.
- [x] Remove the DockItem proximity animation and its Motion pipeline,
      simplifying the component to a native button with an `id`-only props
      contract; delete `useDockMotion` and all `mouseY` plumbing.
- [x] Refine `DockItem` into a single `motion.button` with a unified StyleX
      `root`, default-plus-active variants, and semantic dock color tokens;
      remove redundant resets and transitions, and verify pointer motion,
      hover/active colors, UI build, and targeted ESLint.
- [x] Rename the dock state contract to `dockSide`/`toggleDockSide` across the
      store, header and workbench components, motion hook, and shortcut
      dependencies, with no stale references; UI build and targeted ESLint pass.
- [x] Hoist `DockMark` into `NavigationDock` as a persistent sibling, derive
      `activeIndex` from the navigation store, and replace Motion shared-layout
      animation with a StyleX dynamic `offset`; use `dockMarkStyles[dockSide]`
      for the docking-side variants.
- [x] Move the dock active background to `colorTokens.dockActiveBg` and
      streamline `DockMark` presentation around `root`, `offset`, and side
      variants, keeping only the required transform transition fields and
      marking the remaining geometry values TBD for the Item/style review.
- [x] Migrate the UI animation dependency from `framer-motion` to the `motion`
      package, switch all imports to `motion/react`, and refresh the lockfile;
      the UI build, ESLint, and format checks pass.
- [x] Move `dockItemIcons` to `icons/workbench.ts` to separate workbench icon
      styling from the shared module icon mapping. Align module identifier
      comments across types, constants, and icons.
- [x] Render `DockItem` icons from the `dockItemIcons` map and use
      `dockItemIconStyles` for their 18 px dimensions. Use the default Lucide
      stroke for both active and inactive icons.
- [x] Split `DockItem` navigation subscriptions into the activation action and
      the derived `isActive` value. In an isolated React Profiler test, button
      updates per module switch dropped from seven to two.
- [x] Merge the `DockItem` icon wrappers into one `motion.span` so the
      background and icon translate and scale together. Remove the duplicate
      wrapper styles and verify matching dimensions and transforms in WKWebView.
- [x] Replace `NAV_ITEMS`/`NavItemConfig` with a `MODULE_IDS` tuple and a
      `MODULE_ICONS` mapping (`satisfies Record<ModuleId, LucideIcon>`); make
      `DockItem` self-fetch its icon by id, keep settings constants icon-free
      with consumers resolving icons, and add the refined module/common files
      to the oxfmt and ESLint allowlists.
- [x] Move the module identifier into `types/common/id.ts` as `ModuleId`
      (formerly `NavId`), rename the navigation store fields to
      `activeModuleId`/`setActiveModuleId`, and strip the `sci` prefix from the
      seven module id values; the navigation mechanism layer keeps its naming.
- [x] Rename `SidebarState` to `DockState` and `SidebarShortcutDeps` to
      `DockShortcutDeps` in the types layer, switching the shortcut dispatcher
      field to `dock`; hook function names stay untouched for later passes.
- [x] Rename `SidebarStore` to `DockStore` (`useDockStore`), updating all
      component and hook references while keeping the `SidebarState` type and
      `--sidebar-*` CSS variables for later passes.
- [x] Remove the dead `useSidebarStyles` hook and its barrel export; its
      Tailwind class responsibilities are fully covered by `navigationDockStyles`.
- [x] Move the active navigation subscription into `ModuleStage`, leaving
      `MainWorkbench` responsible only for dock and stage composition.
- [x] Complete the first-pass Dock component structure by localizing the active
      mark's docking-side subscription, renaming it to `DockMark`, and moving
      its presentation into `dockMarkStyles`.
- [x] Extract navigation item motion into `hooks/motion/useDockMotion`, with
      internal docking-side subscription and concise bilingual documentation.
- [x] Restore the navigation dock's full-height animation wrapper and
      content-sized capsule to correct vertical alignment and toggle motion.
- [x] Move active navigation state and activation handling into `DockItem`, so
      `NavigationDock` only composes items without forwarding navigation props.
- [x] Remove the shared navigation `label` field and its DockItem usage, using
      module IDs as temporary display names in settings and placeholder views.
- [x] Align the navigation dock style export and bilingual comments with the
      `NavigationDock` component name, and align the dock item style comments
      with its navigation-item responsibility, preserving all style behavior.
- [x] Rename `MainStage` to `ModuleStage` under `workbench/stage` to pair with
      `NavigationDock`, reserving workspace terminology for project-level scope.
- [x] Move the workbench layout styles into `mainWorkbenchStyles` at the top of
      `styles/workbench.ts`, and whitelist `workbench/index.ts` and
      `MainWorkbench.tsx` in both oxfmt and the refined ESLint scope.
- [x] Migrate the sidebar container to `workbench/dock/NavigationDock` and add
      `MainWorkbench` as the only public export of the workbench directory, so
      `MainLayout` only assembles header, workbench, and settings.
- [x] Tighten the ESLint boundary so `layouts` can no longer import from the
      store directly.
- [x] Rename the sidebar toggle button, icon, and styles to their Dock
      counterparts and update `WindowHeader` without changing behavior.
- [x] Align the side switch button and icon descriptions with navigation dock
      terminology while preserving component names and behavior.
- [x] Refine `DockItem` to consume navigation item configuration and StyleX
      styles without forwarding a selection callback.
- [x] Separate the `Sidebar` JSX into an `aside` layout container, a
      full-height animation wrapper, and a content-sized navigation capsule.
- [x] Review the sidebar boundaries in `MainLayout` and move navigation
      subscriptions into `Sidebar` while keeping `MainStage` unchanged.
- [x] Migrate `Sidebar` styles to `sidebarStyles` in `styles/workbench.ts`,
      remove its Tailwind classes, `memo`, and obsolete props contract.
- [x] Pass targeted ESLint, TypeScript, and full UI build validation.
- [x] Align the Rust opener and OS plugin crate versions with their npm packages
      (2.7.3 and 2.4.0) to fix the Tauri startup version mismatch. `cargo check`
      passes after retrying the registry download.
