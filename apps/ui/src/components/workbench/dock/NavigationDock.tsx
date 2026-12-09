// apps/ui/src/components/workbench/dock/NavigationDock.tsx
import { props } from "@stylexjs/stylex";
import { useMotionValue } from "motion/react";
import type { JSX, MouseEvent } from "react";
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
  const { isOpen, side } = useDockStore(
    useShallow(({ isOpen, side }) => ({ isOpen, side }))
  );

  const mouseY = useMotionValue(Infinity);

  const resetMouseY = () => mouseY.set(Infinity);
  const trackMouseY = (event: MouseEvent<HTMLElement>) => mouseY.set(event.pageY);

  return (
    <aside
      {...props(
        navigationDockStyles.root,
        isOpen ? navigationDockStyles.rootOpen : navigationDockStyles.rootClosed,
        side === "left" ? navigationDockStyles.alignRight : navigationDockStyles.alignLeft
      )}
      onMouseLeave={resetMouseY}
      onMouseMove={trackMouseY}
    >
      <div
        {...props(
          navigationDockStyles.dock,
          isOpen ? navigationDockStyles.dockOpen : navigationDockStyles.dockClosed,
          !isOpen &&
            (side === "left"
              ? navigationDockStyles.dockClosedLeft
              : navigationDockStyles.dockClosedRight)
        )}
      >
        <nav
          {...props(
            navigationDockStyles.navigation,
            side === "left"
              ? navigationDockStyles.navigationLeft
              : navigationDockStyles.navigationRight
          )}
        >
          {MODULE_IDS.map((id) => (
            <DockItem id={id} key={id} mouseY={mouseY} />
          ))}

          <DockMark />
        </nav>
      </div>
    </aside>
  );
}
