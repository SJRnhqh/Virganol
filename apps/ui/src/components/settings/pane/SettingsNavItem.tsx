// apps/ui/src/components/settings/pane/SettingsNavItem.tsx
import { defaultMarker, props } from "@stylexjs/stylex";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import type { JSX } from "react";

import type { SettingsTab } from "@/types";
import { useSettingsStore } from "@/store";
import { settingsNavItemStyles } from "@/styles";

interface SettingsNavItemProps {
  tabId: SettingsTab;
  label: string;
  icon: LucideIcon;
}

/** Navigation item of the settings.
 *
 * 设置的导航项。
 */
export function SettingsNavItem({
  tabId,
  label,
  icon: Icon,
}: SettingsNavItemProps): JSX.Element { // TBD
  const isActive = useSettingsStore((state) => state.activeTab === tabId);
  const handleActivate = useSettingsStore((state) => state.setTab);

  const {
    active,
    icon,
    iconActive,
    iconInactive,
    inactive,
    indicator,
    label: labelStyle,
    root,
  } = settingsNavItemStyles;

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
      <span {...props(labelStyle)}>{label}</span>
    </button>
  );
}
