// apps/ui/src/icons/settings.ts
import { props } from "@stylexjs/stylex";
import { type LucideIcon, Settings2 } from "lucide-react";
import { createElement, type ReactElement } from "react";

import type { SettingsTab } from "@/types";
import { settingsTabItemIconStyles } from "@/styles";
import { MODULE_ICONS } from "./modules";

/** Settings tab item icons.
 *
 * 设置页签项图标。
 */
export const settingsTabItemIcons = Object.fromEntries(
  Object.entries({
    general: Settings2,
    ...MODULE_ICONS,
  } satisfies Record<SettingsTab, LucideIcon>).map(([tabId, Icon]) => [
    tabId,
    createElement(Icon, props(settingsTabItemIconStyles.icon)),
  ])
) as Record<SettingsTab, ReactElement>;
