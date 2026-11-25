// apps/ui/src/components/workbench/dock/DockItem.tsx
import { props } from "@stylexjs/stylex";
import { motion, type MotionValue } from "framer-motion";
import type { JSX } from "react";

import type { NavItemConfig } from "@/types";
import { useNavigationStore, useSidebarStore } from "@/store";
import { useDockMotion } from "@/hooks";
import { dockItemStyles } from "@/styles";
import { NavIndicator } from "./NavIndicator";

interface DockItemProps {
  item: NavItemConfig;
  mouseY: MotionValue<number>;
}

/** Navigation item of the workbench.
 *
 * 工作台的导航项。
 */
export function DockItem({ item, mouseY }: DockItemProps): JSX.Element { // TBD：Store/Hooks/JSX/Styles
  const activeNavId = useNavigationStore((state) => state.activeNavId);
  const side = useSidebarStore((state) => state.side);
  const isActive = activeNavId === item.id;

  const { ref, x, scale } = useDockMotion(mouseY);
  const { icon: Icon, id } = item;

  const handleActivate = () => {
    useNavigationStore.getState().setActiveNavId(id);
  };

  return (
    <button {...props(dockItemStyles.root)} onClick={handleActivate} ref={ref}>
      {isActive && <NavIndicator side={side} />}

      <motion.div {...props(dockItemStyles.motion)} style={{ x, scale }}>
        <div
          {...props(
            dockItemStyles.icon,
            isActive ? dockItemStyles.iconActive : dockItemStyles.iconInactive
          )}
        >
          <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
        </div>
      </motion.div>
    </button>
  );
}
