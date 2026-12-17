// apps/ui/src/components/settings/pane/SettingsNavigation.tsx
import { props } from "@stylexjs/stylex";
import { Settings2 } from "lucide-react";
import { motion } from "motion/react";
import type { JSX } from "react";

import { SETTINGS_TABS } from "@/constants";
import { useSettingsStore } from "@/store";
import { settingsNavigationStyles } from "@/styles";
import { MODULE_ICONS } from "@/icons";
import { SettingsNavItem } from "./SettingsNavItem";

/** Navigation of the settings.
 *
 * 设置的导航列表。
 */
export function SettingsNavigation(): JSX.Element { // TBD
  const setTab = useSettingsStore((state) => state.setTab);

  const { root } = settingsNavigationStyles;

  return (
    <motion.nav {...props(root)}>
      {SETTINGS_TABS.map((tab) => (
        <SettingsNavItem
          icon={tab.id === "general" ? Settings2 : MODULE_ICONS[tab.id]}
          key={tab.id}
          label={tab.label}
          onClick={() => setTab(tab.id)}
          tabId={tab.id}
        />
      ))}
    </motion.nav>
  );
}
