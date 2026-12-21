// apps/ui/src/components/settings/panels/PanelBoard.tsx
import { props } from "@stylexjs/stylex";
import { createElement, type JSX } from "react";

import { SETTINGS_TABS } from "@/constants";
import { useSettingsStore } from "@/store";
import { settingsPanelBoardStyles } from "@/styles";
import { SpiritPanel } from "@/features";
import { GeneralPanel } from "./GeneralPanel";

/** Content panel of the settings.
 *
 * 设置的内容面板。
 */
export function PanelBoard(): JSX.Element { // TBD
  const activeTab = useSettingsStore((state) => state.activeTab);

  const { root, content } = settingsPanelBoardStyles;

  return (
    <div {...props(root)}>
      <div {...props(content)}>
        {createElement(
          [GeneralPanel, SpiritPanel][
            SETTINGS_TABS.findIndex((tabId) => tabId === activeTab)
          ] ?? (() => null),
        )}
      </div>
    </div>
  );
}
