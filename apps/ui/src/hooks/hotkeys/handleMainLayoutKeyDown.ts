// apps/ui/src/hooks/hotkeys/handleMainLayoutKeyDown.ts
import type { MainLayoutShortcutDeps } from "@/types";
import { handleSettingsKeyDown } from "./handleSettingsKeyDown";
import { handleSidebarKeyDown } from "./handleSidebarKeyDown";

/** Handles keyboard shortcuts for the application's shell layout.
 *
 * 处理应用的外壳布局快捷键。
 */
export function handleMainLayoutKeyDown(event: KeyboardEvent, deps: MainLayoutShortcutDeps) {
  // TBD
  const target = event.target;
  const isEditable =
    target instanceof HTMLElement &&
    (target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.isContentEditable);
  if (isEditable) return;

  const { isMod, key } = normalizeShortcutKey(event);

  if (handleSidebarKeyDown(event, isMod, key, deps.dock)) return;
  handleSettingsKeyDown(event, isMod, key, deps.settings);
}

/** Normalizes shortcut input.
 *
 * 规范化快捷键输入。
 */
function normalizeShortcutKey(event: KeyboardEvent) {
  // TBD
  const isMac = /Mac|iPod|iPhone|iPad/.test(navigator.userAgent);
  const isMod = isMac ? event.metaKey : event.ctrlKey;
  const key = event.key.toLowerCase();

  return { isMod, key };
}
