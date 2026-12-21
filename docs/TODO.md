# Branch TODO

- Branch: `feat/spirit-hooks-settings`
- Parent: `feat/spirit`
- Goal: Review RSLint migration, keyboard shortcut hooks, and SettingsModal boundaries.

## Current

- [ ] Continue RSLint migration with 18 candidates: 16 TypeScript baseline rules (including the deferred `@typescript-eslint/ban-ts-comment` message-difference decision), `no-restricted-syntax`, and `react-hooks/exhaustive-deps`.

## Planned

- [ ] Revalidate two deferred TypeScript rules after RSLint runtime changes: `no-unsafe-function-type` and `no-wrapper-object-types`.

## Completed

- [x] Update `immer`, `tailwind-merge`, `globals`, `@lobehub/icons`, and `stylelint` to their latest patch or minor versions within the branch diff budget, with repository validation passing.
- [x] Move `lib/utils` and all `lib/animations` modules into `features/shared/lib` with shared barrels, update all 13 consumers to import from `@/features/shared/lib`, and consolidate the remaining shell events/platform modules under the `apps/ui/src/lib/**` oxfmt allowlist.
- [x] Consolidate the oxfmt allowlist into `apps/ui/src/components/**` now that the layer contains only shell components, with all 25 files passing format checks.
- [x] Move `BaseExpandableMenu` from `components/base` to `features/shared/components`, expose it through shared feature barrels, and update `ProviderCard` to import it from `@/features/shared` without changing its implementation.
- [x] Migrate `@typescript-eslint/explicit-module-boundary-types` to RSLint after confirming official full support and identical diagnostics across all 48 findings in 35 files; enable it globally, add the explicit return types, and remove the obsolete ESLint refinement scope.
- [x] Expand ESLint and oxfmt refinement coverage to all Settings shell components, apply canonical formatting, and add the explicit empty-shell return type for `GeneralPanel`; keep base and feature-owned components outside this scope.
- [x] Finalize Settings shell styling for normal windows, align shared icons to `1rem` and tab radii to `0.875rem`, and retain scoped `TBD: Dev` markers for compact pane/tab JSX and panel padding; keep feature-owned panels and private hook cleanup deferred.
- [x] Merge `PanelBoard` into a single styled container, migrate `settingsPanelBg` to StyleX tokens, remove the duplicate `dockIconActive` token, and mark General content and padding for responsive follow-up.
- [x] Move `GeneralPanel` into `panels/content`, expose it through a barrel, and keep it as a documented empty shell for future appearance and language settings.
- [x] Expand ESLint and oxfmt refinement coverage to all constants modules and format `SETTINGS_TABS` accordingly.
- [x] Simplify `PanelBoard` to resolve the active panel through `SETTINGS_TABS`, remove redundant tab configuration wrappers, and delete the legacy custom scrollbar stylesheet.
- [x] Move `SpiritPanel` into `features/bot/components/settings`, expose it through the feature barrel, and keep `LLMProviders` internal to the feature.
- [x] Refine SettingsModal styling with fluid 70%/85% sizing, a 20px radius, inline 1200px perspective transforms, and redundant field cleanup after browser comparisons.
- [x] Limit settings navigation and panel registration to implemented General and Spirit panels, replace ComingSoonPanel with GeneralPanel, and use a typed component map.
- [x] Focus the native dialog container on open without scrolling and hide only its outline, preserving keyboard Tab navigation and control focus styles.
- [x] Replace the custom SettingsModal div structure with a native dialog, preserve animated presence and dismissal behavior, and remove the custom overlay root.
- [x] Rename the SettingsModal backdrop callback to `handleDismiss` to match the component action-handler naming convention.
- [x] Remove the transparent modal backdrop and obsolete rootClosing styles after Chrome rendering and closing-animation comparisons, and move the modal style TBD to dialog.
- [x] Share `withCurrentTarget` between SettingsModal and WindowHeader and include `lib/events` in the ESLint and oxfmt refinement allowlists, with RSLint and repository checks passing.
- [x] Enable `no-floating-promises`, `no-meaningless-void-operator`, and `no-misused-promises` in RSLint, make asynchronous window callbacks explicitly return void, and verify the rules pass.
- [x] Remove unused palette and legacy canvas, action, and node CSS variables.
- [x] Replace modal motion variants with native CSS transitions and `@starting-style`, merge backdrop into root, and retain lifecycle and WebView compatibility TBDs.
- [x] Patch StyleX 0.19.2 to preserve distinct `@starting-style` rules during development. Verify modal entry, reversal, and style hot updates in WebKit and Chrome.
- [x] Merge the SettingsModal backdrop into the root, define entry and exit transitions in StyleX, and keep the private hook focused on mounting and exit completion.
- [x] Remove unused modal and panel-switch Motion variants.
- [x] Simplify modal root to grid centering, remove padding and isolation, and retain TBD markers on the modal, hook, and z-index.
- [x] Remove the unused react-icons dependency and its lockfile records.
- [x] Update eslint-plugin-boundaries and stylelint-config-recess-order with a 54-line patch diff within the branch budget.
- [x] Consolidate SettingsTabItem default and active styles, align semantic state tokens, and remove obsolete shadow and label styling.
- [x] Adopt pre-created settingsTabItemIcons with independent icon styles and inline typed source mapping.
- [x] Remove SettingsTabItem motion, indicator decoration, obsolete positioning, and unused indicator tokens while retaining active state styling.
- [x] Simplify the pane tabs layout to a single-column grid and retain TBD markers on spacing values.
- [x] Centralize SettingsTabItemProps under types/props and remove the component-local interface.
- [x] Merge SettingsNavigation into SettingsNavigationPane, fold its layout into the tabs style, and remove the standalone component and redundant motion wrapper.
- [x] Rename SettingsNavItem to SettingsTabItem and the legacy config interface to SettingsTabConfig, aligning files, styles, and comments.
- [x] Introduce SETTINGS_TABS as a typed identifier tuple, preserve legacy SETTINGS_TAB_CONFIGS for PanelBoard, and simplify navigation to direct ID mapping.
- [x] Centralize SETTINGS_TAB_ICONS and reduce SettingsNavItem props to tabId for icons, labels, activation state, and tab activation.
- [x] Render SettingsNavItem text directly from tabId and remove redundant label props and settings-tab configuration fields.
- [x] Move tab activation into SettingsNavItem, remove the parent list's store dependency and onClick prop, and align handleActivate naming with DockItem.
- [x] Let SettingsNavItem subscribe to its activation state through tabId and remove the parent list's activeTab subscription.
- [x] Group Settings navigation pane, navigation, and navigation item styles before the panel board styles to match the component hierarchy.
- [x] Simplify SettingsNavigationPane structure, inherit default typography, tokenize pane colors with the Bosquet supertonic role, and retain responsive spacing TBD markers.
- [x] Refine SettingsNavItem conventions, extract active, hover, icon, and indicator styles into StyleX, and retain TBD markers on the component and styles.
- [x] Refine SettingsNavigation conventions and store subscriptions, extract its navigation layout into StyleX, and retain TBD markers on the component and styles.
- [x] Refine PanelBoard conventions, extract its content layout into StyleX, preserve the global scrollbar class, and retain TBD markers on the component and styles.
- [x] Rename SettingsSidebar to SettingsNavigationPane, move its component family under `pane`, extract parent styles into StyleX, and retain TBD markers on parent components and modal styles.
- [x] Refine SettingsModal conventions and store subscriptions, make sizing viewport-responsive, extract equivalent StyleX styles, and leave TBD markers for detailed review.
- [x] Migrate `@typescript-eslint/no-array-constructor` to RSLint with matching diagnostics; 18 of 61 candidates remain.
- [x] Migrate the remaining 11 ESLint Core rules to RSLint with per-rule equivalence probes, completing all 42 baseline Core candidates; 19 of 61 candidates remain.
- [x] Migrate 31 ESLint Core rules to RSLint with per-rule equivalence probes, including parser-level checks for legacy octal syntax; 30 of 61 candidates remain.
- [x] Migrate `react-hooks/rules-of-hooks` to RSLint, unify all five rules across UI TS/TSX files, and enforce sorted keys in RSLint and Rsbuild configs.
- [x] Migrate six supported `import-x` rules to RSLint with tsconfig alias resolution and equivalence probes; keep `import-x/no-rename-default` in ESLint.
- [x] Migrate two TypeScript import rules and six ESLint Core rules to RSLint, fixing two type-only side-effect imports in bot hooks.
- [x] Migrate `no-restricted-imports` and `no-restricted-exports` to RSLint with 216/213-file coverage, completing 17 of 81 candidates.
- [x] Rename the layout shortcut hook to `useMainLayoutShortcuts` and align its application-shell documentation.
- [x] Refine main layout shortcut subscriptions, dispatcher naming, and dependency types; mark remaining hotkey handlers for detailed review.
- [x] Memoize main layout shortcut dependency assembly to keep the event callback focused and stable.
- [x] Simplify main layout shortcut dispatch with platform-aware modifiers, editable filtering, and Dock-first boolean short-circuiting.
- [x] Align Dock handler naming and finalize Settings shortcut handling.
- [x] Add `hooks/hotkeys` and all type modules to the ESLint and oxfmt refinement allowlists.
- [x] Complete hotkeys and types refinement coverage with explicit return types and formatter alignment.
- [x] Centralize Tauri window access in `lib/platform/window` and synchronize maximized/fullscreen state in `useWindowState`.
- [x] Simplify window guards and subscriptions, then type the window state hook result.
- [x] Expand ESLint and oxfmt refinement coverage to all hooks and order hooks between icons and store.
- [x] Add `WindowState` typing and derive `WindowControlsProps` from it.
- [x] Move `WindowOperation` into `types/logic` and allow lib to depend on types.
