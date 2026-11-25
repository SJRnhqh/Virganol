// apps/ui/src/components/workbench/dock/DockItem.tsx
import { props } from "@stylexjs/stylex";
import { motion, type MotionValue, useSpring, useTransform } from "framer-motion";
import { type JSX, useRef } from "react";

import type { NavItemConfig, SidebarState } from "@/types";
import { useNavigationStore } from "@/store";
import { dockItemStyles } from "@/styles";
import { NavIndicator } from "./NavIndicator";

interface DockItemProps {
  item: NavItemConfig;
  mouseY: MotionValue<number>;
  side: SidebarState["side"];
}

/** Navigation item of the workbench.
 *
 * 工作台的导航项。
 */
export function DockItem({ item, mouseY, side }: DockItemProps): JSX.Element { // TBD：Store/Hooks/JSX/Styles
  const activeNavId = useNavigationStore((state) => state.activeNavId);
  const isActive = activeNavId === item.id;

  const ref = useRef<HTMLButtonElement>(null);
  const { icon: Icon, id } = item;

  const distance = useTransform(mouseY, (value) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
    return value - bounds.y - bounds.height / 2;
  });
  const xOffset = side === "left" ? 16 : -16;
  const xSync = useTransform(distance, [-80, 0, 80], [0, xOffset, 0]);
  const scaleSync = useTransform(distance, [-80, 0, 80], [1, 1.15, 1]);
  const springConfig = { stiffness: 800, damping: 35, mass: 0.1 };
  const x = useSpring(xSync, springConfig);
  const scale = useSpring(scaleSync, springConfig);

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
