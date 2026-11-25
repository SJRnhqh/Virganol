// apps/ui/src/components/workbench/Sidebar/Sidebar.tsx
import { props } from "@stylexjs/stylex";
import { useMotionValue } from "framer-motion";
import type { JSX, MouseEvent } from "react";
import { useShallow } from "zustand/react/shallow";

import { NAV_ITEMS } from "@/constants";
import { useNavigationStore, useSidebarStore } from "@/store";
import { sidebarStyles } from "@/styles";
import { DockItem } from "./DockItem";

/** Navigation sidebar of the workbench.
 *
 * 工作台的导航侧栏。
 */
export function Sidebar(): JSX.Element {
  const { isOpen, side } = useSidebarStore(
    useShallow(({ isOpen, side }) => ({ isOpen, side }))
  );
  const { activeNavId, setActiveNavId } = useNavigationStore(
    useShallow(({ activeNavId, setActiveNavId }) => ({ activeNavId, setActiveNavId }))
  );

  const mouseY = useMotionValue(Infinity);

  const resetMouseY = () => mouseY.set(Infinity);
  const trackMouseY = (event: MouseEvent<HTMLElement>) => mouseY.set(event.pageY);

  return (
    <aside
      {...props(
        sidebarStyles.root,
        isOpen ? sidebarStyles.rootOpen : sidebarStyles.rootClosed,
        side === "left" ? sidebarStyles.dockRight : sidebarStyles.dockLeft
      )}
      onMouseLeave={resetMouseY}
      onMouseMove={trackMouseY}
    >
      <div
        {...props(
          sidebarStyles.dock,
          isOpen ? sidebarStyles.dockOpen : sidebarStyles.dockClosed,
          !isOpen &&
            (side === "left" ? sidebarStyles.dockClosedLeft : sidebarStyles.dockClosedRight)
        )}
      >
        <nav
          {...props(
            sidebarStyles.navigation,
            side === "left" ? sidebarStyles.navigationLeft : sidebarStyles.navigationRight
          )}
        >
          {NAV_ITEMS.map((item) => (
            <DockItem
              icon={item.icon}
              isActive={activeNavId === item.id}
              key={item.id}
              mouseY={mouseY}
              onClick={() => setActiveNavId(item.id)}
              side={side}
            />
          ))}
        </nav>
      </div>
    </aside>
  );
}
