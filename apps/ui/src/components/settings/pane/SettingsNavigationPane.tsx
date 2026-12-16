// apps/ui/src/components/settings/pane/SettingsNavigationPane.tsx
import { props } from "@stylexjs/stylex";
import { motion } from "motion/react";
import type { JSX } from "react";

import { settingsNavigationPaneStyles } from "@/styles";
import { SettingsNavigation } from "./SettingsNavigation";

/** Settings navigation pane of the application.
 *
 * 设置的导航窗格。
 */
export function SettingsNavigationPane(): JSX.Element { // TBD
  const { header, root, title } = settingsNavigationPaneStyles;

  return (
    <motion.div {...props(root)} animate="visible" initial="hidden">
      <motion.div {...props(header)}>
        <h2 {...props(title)}>Settings</h2>
      </motion.div>

      <SettingsNavigation />
    </motion.div>
  );
}
