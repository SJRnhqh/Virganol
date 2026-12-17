// apps/ui/src/components/settings/panels/PanelBoard.tsx
import { props } from "@stylexjs/stylex";
import { type LucideIcon, Monitor, Settings2 } from "lucide-react";
import type { JSX, ReactElement } from "react";

import { type PanelType, SETTINGS_TAB_CONFIGS } from "@/constants";
import { cn } from "@/lib";
import { useSettingsStore } from "@/store";
import { settingsPanelBoardStyles } from "@/styles";
import { MODULE_ICONS } from "@/icons";
import { ComingSoonPanel } from "./ComingSoonPanel";
import { SpiritPanel } from "./SpiritPanel";

/** Content panel of the settings.
 *
 * 设置的内容面板。
 */
export function PanelBoard(): JSX.Element { // TBD
  const activeTab = useSettingsStore((state) => state.activeTab);
  const currentTabInfo = SETTINGS_TAB_CONFIGS.find((t) => t.id === activeTab);

  const { content, root } = settingsPanelBoardStyles;
  const contentProps = props(content);

  const renderPanel = (
    panelType: PanelType,
    displayName?: string,
    icon?: LucideIcon,
  ): ReactElement => {
    switch (panelType) {
      case "spirit":
        return <SpiritPanel />;
      default:
        return (
          <ComingSoonPanel
            icon={icon || Monitor}
            name={displayName || "Unknown"}
          />
        );
    }
  };

  return (
    <div {...props(root)}>
      <div
        {...contentProps}
        className={cn(contentProps.className, "settings-panel-scroll")}
      >
        {currentTabInfo &&
          renderPanel(
            currentTabInfo.panelType,
            currentTabInfo.panelDisplayName,
            currentTabInfo.id === "general"
              ? Settings2
              : MODULE_ICONS[currentTabInfo.id],
          )}
      </div>
    </div>
  );
}
