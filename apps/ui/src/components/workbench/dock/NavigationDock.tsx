// apps/ui/src/components/workbench/dock/NavigationDock.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { MODULE_IDS } from "@/constants";
import { useDockStore } from "@/store";
import { navigationDockStyles } from "@/styles";
import { DockItem } from "./DockItem";
import { DockMark } from "./DockMark";

/** Navigation dock of the workbench.
 *
 * 工作台的导航坞。
 */
export function NavigationDock(): JSX.Element {
  const isOpen = useDockStore((state) => state.isOpen);
  const dockSide = useDockStore((state) => state.dockSide);

  const { root, closed, dockedLeft, navigation, capsuleLeft, capsuleRight } = navigationDockStyles;

  return (
    <aside {...props(root, !isOpen && closed, dockSide === "left" && dockedLeft)}>
      <nav {...props(navigation, dockSide === "left" ? capsuleLeft : capsuleRight)}>
        {MODULE_IDS.map((moduleId) => (
          <DockItem key={moduleId} moduleId={moduleId} />
        ))}

        <DockMark />
      </nav>
    </aside>
  );
}
