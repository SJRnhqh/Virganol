// apps/ui/src/components/header/DockToggleButton.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";
import { useShallow } from "zustand/react/shallow";

import { useDockStore } from "@/store";
import { dockToggleButtonStyles, headerSharedStyles } from "@/styles";
import { dockToggleButtonIcon } from "@/icons";

/** Dock toggle button of the application.
 *
 * 应用的导航坞开合按钮。
 */
export function DockToggleButton(): JSX.Element {
  const {
    isOpen,
    dockSide,
    toggle: handleToggle,
  } = useDockStore(useShallow(({ isOpen, dockSide, toggle }) => ({ isOpen, dockSide, toggle })));

  return (
    <button
      {...props(
        headerSharedStyles.button,
        headerSharedStyles.buttonBg,
        dockSide === "right" && dockToggleButtonStyles.mirrored,
        !isOpen && dockToggleButtonStyles.closed
      )}
      onClick={handleToggle}
    >
      {dockToggleButtonIcon}
    </button>
  );
}
