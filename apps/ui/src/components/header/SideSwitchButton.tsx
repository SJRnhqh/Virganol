// apps/ui/src/components/header/SideSwitchButton.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { useDockStore } from "@/store";
import { headerSharedStyles } from "@/styles";
import { sideSwitchButtonIcon } from "@/icons";

/** Side switch button of the application.
 *
 * 应用的导航坞换边按钮。
 */
export function SideSwitchButton(): JSX.Element {
  const handleSwitch = useDockStore((state) => state.toggleDockSide);

  return (
    <button
      {...props(headerSharedStyles.button, headerSharedStyles.buttonBg)}
      onClick={handleSwitch}
    >
      {sideSwitchButtonIcon}
    </button>
  );
}
