// apps/ui/src/components/settings/pane/SettingsNavigationPane.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { settingsNavigationPaneStyles } from "@/styles";
import { SettingsNavigation } from "./SettingsNavigation";

/** Settings navigation pane of the application.
 *
 * 设置的导航窗格。
 */
export function SettingsNavigationPane(): JSX.Element {
  const { root, label } = settingsNavigationPaneStyles;

  return (
    <div {...props(root)}>
      <h2 {...props(label)}>Settings</h2>
      <SettingsNavigation />
    </div>
  );
}
