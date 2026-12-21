// apps/ui/src/components/settings/pane/SettingsNavigationPane.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { SETTINGS_TABS } from "@/constants";
import { settingsNavigationPaneStyles } from "@/styles";
import { SettingsTabItem } from "./SettingsTabItem";

/** Settings navigation pane.
 *
 * 设置导航窗格。
 */
export function SettingsNavigationPane(): JSX.Element {
  const { root, label, tabs } = settingsNavigationPaneStyles;

  return (
    // TBD: Dev
    <div {...props(root)}>
      <h2 {...props(label)}>Settings</h2>

      <nav {...props(tabs)}>
        {SETTINGS_TABS.map((tabId) => (
          <SettingsTabItem key={tabId} tabId={tabId} />
        ))}
      </nav>
    </div>
  );
}
