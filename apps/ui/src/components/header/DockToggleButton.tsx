// apps/ui/src/components/header/DockToggleButton.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { useDockStore } from "@/store";
import { dockToggleButtonStyles, headerSharedStyles } from "@/styles";
import { dockToggleButtonIcon } from "@/icons";

/** Dock toggle button of the application.
 *
 * 应用的导航坞开合按钮。
 */
export function DockToggleButton(): JSX.Element {
  const dockSide = useDockStore((state) => state.dockSide);
  const isOpen = useDockStore((state) => state.isOpen);
  const handleToggle = useDockStore((state) => state.toggle);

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
