// apps/ui/src/components/workbench/dock/NavigationDock.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";
import { useShallow } from "zustand/react/shallow";

import { MODULE_IDS } from "@/constants";
import { useDockStore } from "@/store";
import { navigationDockStyles } from "@/styles";
import { DockItem } from "./DockItem";
import { DockMark } from "./DockMark";

/** Navigation dock of the workbench.
 *
 * 工作台的导航坞。
 */
export function NavigationDock(): JSX.Element { // TBD：Store/Hooks/JSX/Styles
  const { isOpen, dockSide } = useDockStore(
    useShallow(({ isOpen, dockSide }) => ({ isOpen, dockSide }))
  );

  return (
    <aside
      {...props(
        navigationDockStyles.root,
        isOpen ? navigationDockStyles.rootOpen : navigationDockStyles.rootClosed,
        dockSide === "left" ? navigationDockStyles.alignRight : navigationDockStyles.alignLeft
      )}
    >
      <div
        {...props(
          navigationDockStyles.dock,
          isOpen ? navigationDockStyles.dockOpen : navigationDockStyles.dockClosed,
          !isOpen &&
            (dockSide === "left"
              ? navigationDockStyles.dockClosedLeft
              : navigationDockStyles.dockClosedRight)
        )}
      >
        <nav
          {...props(
            navigationDockStyles.navigation,
            dockSide === "left"
              ? navigationDockStyles.navigationLeft
              : navigationDockStyles.navigationRight
          )}
        >
          {MODULE_IDS.map((moduleId) => (
            <DockItem key={moduleId} moduleId={moduleId} />
          ))}

          <DockMark />
        </nav>
      </div>
    </aside>
  );
}
