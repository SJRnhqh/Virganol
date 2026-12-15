// apps/ui/src/hooks/hotkeys/handleMainLayoutKeyDown.ts
import type { MainLayoutShortcutDeps } from "@/types";
import { isMac } from "@/lib";
import { handleSettingsKeyDown } from "./handleSettingsKeyDown";
import { handleSidebarKeyDown } from "./handleSidebarKeyDown";

/** Handles keyboard shortcuts for the application's shell layout.
 *
 * 处理应用的外壳布局快捷键。
 */
export function handleMainLayoutKeyDown(
  event: KeyboardEvent,
  deps: MainLayoutShortcutDeps,
): boolean {
  const target = event.target;
  const isEditable =
    target instanceof HTMLElement &&
    (target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT" ||
      target.isContentEditable);
  if (isEditable) return false;

  const isMod = isMac ? event.metaKey : event.ctrlKey;
  const key = event.key.toLowerCase();

  return (
    handleSidebarKeyDown(event, isMod, key, deps.dock) ||
    handleSettingsKeyDown(event, isMod, key, deps.settings)
  );
}
