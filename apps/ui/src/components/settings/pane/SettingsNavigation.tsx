// apps/ui/src/components/settings/pane/SettingsNavigation.tsx
import { props } from "@stylexjs/stylex";
import { motion } from "motion/react";
import type { JSX } from "react";

import { SETTINGS_TABS } from "@/constants";
import { settingsNavigationStyles } from "@/styles";
import { SettingsNavItem } from "./SettingsNavItem";

/** Navigation of the settings.
 *
 * 设置的导航列表。
 */
export function SettingsNavigation(): JSX.Element { // TBD
  const { root } = settingsNavigationStyles;

  return (
    <motion.nav {...props(root)}>
      {SETTINGS_TABS.map((tabId) => (
        <SettingsNavItem key={tabId} tabId={tabId} />
      ))}
    </motion.nav>
  );
}
