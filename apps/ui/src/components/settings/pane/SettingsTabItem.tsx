// apps/ui/src/components/settings/pane/SettingsTabItem.tsx
import { defaultMarker, props } from "@stylexjs/stylex";
import { motion } from "motion/react";
import type { JSX } from "react";

import type { SettingsTab } from "@/types";
import { useSettingsStore } from "@/store";
import { settingsTabItemStyles } from "@/styles";
import { SETTINGS_TAB_ICONS } from "@/icons";

interface SettingsTabItemProps {
  tabId: SettingsTab;
}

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
    indicator,
    label: labelStyle,
    root,
  } = settingsTabItemStyles;

  return (
    <button
      {...props(defaultMarker(), root, isActive ? active : inactive)}
      onClick={() => handleActivate(tabId)}
    >
      {/* 激活状态下的 赭石色指示条 */}
      {isActive && (
        <motion.div
          {...props(indicator)}
          animate={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          layoutId="active-indicator"
          transition={{ duration: 0.2 }}
        />
      )}

      <Icon {...props(icon, isActive ? iconActive : iconInactive)} />
      <span {...props(labelStyle)}>{tabId}</span>
    </button>
  );
}
