// apps/ui/src/components/settings/panels/PanelBoard.tsx
import { props } from "@stylexjs/stylex";
import type { ComponentType, JSX } from "react";

import { type PanelType, SETTINGS_TAB_CONFIGS } from "@/constants";
import { cn } from "@/lib";
import { useSettingsStore } from "@/store";
import { settingsPanelBoardStyles } from "@/styles";
import { GeneralPanel } from "./GeneralPanel";
import { SpiritPanel } from "./SpiritPanel";

const PANELS = {
  general: GeneralPanel,
  spirit: SpiritPanel,
} as const satisfies Record<PanelType, ComponentType>;

/** Content panel of the settings.
 *
 * 设置的内容面板。
 */
export function PanelBoard(): JSX.Element { // TBD
  const activeTab = useSettingsStore((state) => state.activeTab);
  const currentTabInfo = SETTINGS_TAB_CONFIGS.find((t) => t.id === activeTab);
  const ActivePanel = currentTabInfo ? PANELS[currentTabInfo.panelType] : null;

  const { content, root } = settingsPanelBoardStyles;
  const contentProps = props(content);

  return (
    <div {...props(root)}>
      <div
        {...contentProps}
        className={cn(contentProps.className, "settings-panel-scroll")}
      >
        {ActivePanel && <ActivePanel />}
      </div>
    </div>
  );
}
