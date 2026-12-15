// apps/ui/src/types/logic/hotkeys.ts
import type { DockState, SettingsState } from "../state";

/** Dependencies of the global shortcut dispatcher.
 *
 * 全局快捷键分发器的依赖。
 */
export interface ShortcutDeps {
  settings: SettingsShortcutDeps;
  dock: DockShortcutDeps;
}

/** Dependencies of the settings shortcut handler.
 *
 * 设置快捷键处理器的依赖。
 */
export type SettingsShortcutDeps = Pick<
  SettingsState,
  "isOpen" | "open" | "close"
>;

/** Dependencies of the dock shortcut handler.
 *
 * 导航坞快捷键处理器的依赖。
 */
export type DockShortcutDeps = Pick<DockState, "toggle" | "toggleDockSide">;
