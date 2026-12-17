// apps/ui/src/components/settings/pane/SettingsTabItem.tsx
import { defaultMarker, props } from "@stylexjs/stylex";
import type { JSX } from "react";

import type { SettingsTabItemProps } from "@/types";
import { useSettingsStore } from "@/store";
import { settingsTabItemStyles } from "@/styles";
import { SETTINGS_TAB_ICONS } from "@/icons";

/** Settings tab item.
 *
 * 设置页签项。
 */
export function SettingsTabItem({
  tabId,
}: SettingsTabItemProps): JSX.Element { // TBD
  const isActive = useSettingsStore((state) => state.activeTab === tabId);
  const handleActivate = useSettingsStore((state) => state.setTab);

  const Icon = SETTINGS_TAB_ICONS[tabId];

  const {
    active,
    icon,
    iconActive,
    iconInactive,
    inactive,
    label: labelStyle,
    root,
  } = settingsTabItemStyles;

  return (
    <button
      {...props(defaultMarker(), root, isActive ? active : inactive)}
      onClick={() => handleActivate(tabId)}
    >
      <Icon {...props(icon, isActive ? iconActive : iconInactive)} />
      <span {...props(labelStyle)}>{tabId}</span>
    </button>
  );
}
