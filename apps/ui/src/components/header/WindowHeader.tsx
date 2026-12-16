// apps/ui/src/components/header/WindowHeader.tsx
import { props } from "@stylexjs/stylex";
import type { JSX, MouseEvent } from "react";

import { isMac, isTahoeOrNewer, isWindows, startWindowDragging, toggleWindowMaximize } from "@/lib";
import { useWindowState } from "@/hooks";
import { headerSharedStyles, windowHeaderStyles } from "@/styles";
import { DockToggleButton } from "./DockToggleButton";
import { SettingsButton } from "./SettingsButton";
import { SideSwitchButton } from "./SideSwitchButton";
import { WindowControls } from "./WindowControls";

/** Window header of the application.
 *
 * 应用的窗口顶栏。
 */
export function WindowHeader(): JSX.Element {
  const { isMaximized, isFullscreen } = useWindowState();

  const handleDoubleClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) {
      void toggleWindowMaximize();
    }
  };

  const handleMouseDown = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget && event.button === 0 && event.detail === 1) {
      void startWindowDragging();
    }
  };

  const { root: sharedRoot } = headerSharedStyles;
  const { root, preTahoeHeight, trafficLightInset, windowEdgeAlignment, actions } =
    windowHeaderStyles;

  return (
    <header
      {...props(
        sharedRoot,
        root,
        isMac && [!isTahoeOrNewer && preTahoeHeight, !isFullscreen && trafficLightInset],
        isWindows && windowEdgeAlignment
      )}
      onDoubleClick={handleDoubleClick}
      onMouseDown={handleMouseDown}
    >
      <div {...props(actions)}>
        <SideSwitchButton />
        <DockToggleButton />
        <SettingsButton />
      </div>

      {isWindows && <WindowControls isMaximized={isMaximized} />}
    </header>
  );
}
