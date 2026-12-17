// apps/ui/src/icons/settings.ts
import { type LucideIcon, Settings2 } from "lucide-react";

import type { SettingsTab } from "@/types";
import { MODULE_ICONS } from "./modules";

/** Settings tab icons.
 *
 * 设置页签图标。
 */
export const SETTINGS_TAB_ICONS = {
  general: Settings2,
  ...MODULE_ICONS,
} satisfies Record<SettingsTab, LucideIcon>;
