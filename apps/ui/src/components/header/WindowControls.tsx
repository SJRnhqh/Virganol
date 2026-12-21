// apps/ui/src/components/header/WindowControls.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import type { WindowControlsProps } from "@/types";
import { closeWindow, minimizeWindow, toggleWindowMaximize } from "@/lib";
import { headerSharedStyles, windowControlsStyles } from "@/styles";
import { windowControlsIcons } from "@/icons";

/** Window controls of the application.
 *
 * 应用的窗口控制按钮组。
 */
export function WindowControls({ isMaximized }: WindowControlsProps): JSX.Element {
  const { root: sharedRoot, button } = headerSharedStyles;
  const { root, minimizeButton, maximizeButton, closeButton } = windowControlsStyles;

  return (
    <div {...props(sharedRoot, root)}>
      <button {...props(button, minimizeButton)} onClick={() => void minimizeWindow()}>
        {windowControlsIcons.minimize}
      </button>

      <button {...props(button, maximizeButton)} onClick={() => void toggleWindowMaximize()}>
        {isMaximized ? windowControlsIcons.restore : windowControlsIcons.maximize}
      </button>

      <button {...props(button, closeButton)} onClick={() => void closeWindow()}>
        {windowControlsIcons.close}
      </button>
    </div>
  );
}
