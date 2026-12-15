// apps/ui/src/types/logic/hotkeys.ts
import type { DockState, SettingsState } from "../state";

/** Dependencies for the application's shell layout shortcuts.
 *
 * 应用的外壳布局快捷键依赖。
 */
export interface MainLayoutShortcutDeps {
  /** Dock shortcut dependencies.
   *
   * 导航坞快捷键依赖。
   */
  dock: DockShortcutDeps;
  /** Settings shortcut dependencies.
   *
   * 设置快捷键依赖。
   */
  settings: SettingsShortcutDeps;
}

/** Dependencies of the dock shortcut handler.
 *
 * 导航坞快捷键处理器的依赖。
 */
export type DockShortcutDeps = Pick<DockState, "toggle" | "toggleDockSide">;

/** Dependencies of the settings shortcut handler.
 *
 * 设置快捷键处理器的依赖。
 */
export type SettingsShortcutDeps = Pick<
  SettingsState,
  "isOpen" | "open" | "close"
>;
