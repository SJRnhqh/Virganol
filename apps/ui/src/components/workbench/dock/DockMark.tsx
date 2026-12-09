// apps/ui/src/components/workbench/dock/DockMark.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { MODULE_IDS } from "@/constants";
import { useDockStore, useNavigationStore } from "@/store";
import { dockMarkStyles } from "@/styles";

/** Navigation mark of the workbench.
 *
 * 工作台的导航标记。
 */
export function DockMark(): JSX.Element {
  const activeIndex = useNavigationStore((state) =>
    MODULE_IDS.indexOf(state.activeModuleId)
  );
  const dockSide = useDockStore((state) => state.dockSide);

  return (
    <span
      {...props(
        dockMarkStyles.root,
        dockMarkStyles.offset(activeIndex),
        dockMarkStyles[dockSide]
      )}
    />
  );
}
