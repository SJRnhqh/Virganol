// apps/ui/src/components/settings/pane/SettingsTabItem.tsx
import { defaultMarker, props } from "@stylexjs/stylex";
import type { JSX } from "react";

import type { SettingsTabItemProps } from "@/types";
import { useSettingsStore } from "@/store";
import { settingsTabItemStyles } from "@/styles";
import { settingsTabItemIcons } from "@/icons";

/** Settings tab item.
 *
 * 设置页签项。
 */
export function SettingsTabItem({ tabId }: SettingsTabItemProps): JSX.Element {
  const isActive = useSettingsStore((state) => state.activeTab === tabId);
  const handleActivate = useSettingsStore((state) => state.setTab);

  const { root, active } = settingsTabItemStyles;

  return (
    // TBD: Dev
    <button
      {...props(defaultMarker(), root, isActive && active)}
      onClick={() => handleActivate(tabId)}
    >
      {settingsTabItemIcons[tabId]}
      <span>{tabId}</span>
    </button>
  );
}
