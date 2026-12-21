// apps/ui/src/hooks/hotkeys/handleDockKeyDown.ts
import type { DockShortcutDeps } from "@/types";

/** Handles Dock shortcuts.
 *
 * 处理导航坞快捷键。
 */
export function handleDockKeyDown(
  event: KeyboardEvent,
  isMod: boolean,
  key: string,
  deps: DockShortcutDeps
): boolean {
  if (!isMod || event.shiftKey) return false;

  switch (key) {
    case "b":
      event.preventDefault();
      deps.toggle();
      return true;

    case "e":
      event.preventDefault();
      deps.toggleDockSide();
      return true;

    default:
      return false;
  }
}
