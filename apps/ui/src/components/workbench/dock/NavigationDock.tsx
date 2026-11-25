// apps/ui/src/components/workbench/dock/NavigationDock.tsx
import { props } from "@stylexjs/stylex";
import { useMotionValue } from "framer-motion";
import type { JSX, MouseEvent } from "react";
import { useShallow } from "zustand/react/shallow";

import { NAV_ITEMS } from "@/constants";
import { useNavigationStore, useSidebarStore } from "@/store";
import { navigationDockStyles } from "@/styles";
import { DockItem } from "./DockItem";

/** Navigation dock of the workbench.
 *
 * 工作台的导航坞。
 */
export function NavigationDock(): JSX.Element { // TBD：Store/Hooks/JSX/Styles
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
        navigationDockStyles.root,
        isOpen ? navigationDockStyles.rootOpen : navigationDockStyles.rootClosed,
        side === "left" ? navigationDockStyles.alignRight : navigationDockStyles.alignLeft
      )}
      onMouseLeave={resetMouseY}
      onMouseMove={trackMouseY}
    >
      <nav
        {...props(
          navigationDockStyles.navigation,
          side === "left" ? navigationDockStyles.navigationLeft : navigationDockStyles.navigationRight,
          isOpen ? navigationDockStyles.navigationOpen : navigationDockStyles.navigationClosed,
          !isOpen &&
            (side === "left"
              ? navigationDockStyles.navigationClosedLeft
              : navigationDockStyles.navigationClosedRight)
        )}
      >
        {NAV_ITEMS.map((item) => (
          <DockItem
            isActive={activeNavId === item.id}
            item={item}
            key={item.id}
            mouseY={mouseY}
            onSelect={setActiveNavId}
            side={side}
          />
        ))}
      </nav>
    </aside>
  );
}
