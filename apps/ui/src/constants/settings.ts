// apps/ui/src/constants/settings.ts
import type { SettingsTab } from "@/types";

/** Default settings tab.
 *
 * 默认设置页签。
 */
export const DEFAULT_SETTINGS_TAB: SettingsTab = "general";

/** Settings tab identifier constants.
 *
 * 设置页签标识常量。
 */
export const SETTINGS_TABS = [
  "general",
  "spirit",
] as const satisfies readonly SettingsTab[];
