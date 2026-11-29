// apps/ui/src/components/workbench/dock/DockItem.tsx
import { props } from "@stylexjs/stylex";
import { motion, type MotionValue } from "framer-motion";
import type { JSX } from "react";

import type { ModuleId } from "@/types";
import { useNavigationStore } from "@/store";
import { useDockMotion } from "@/hooks";
import { dockItemStyles } from "@/styles";
import { MODULE_ICONS } from "@/icons";
import { DockMark } from "./DockMark";

interface DockItemProps {
  id: ModuleId;
  mouseY: MotionValue<number>;
}

/** Navigation item of the workbench.
 *
 * 工作台的导航项。
 */
export function DockItem({ id, mouseY }: DockItemProps): JSX.Element { // TBD：Hooks/JSX/Styles
  const handleActivate = useNavigationStore((state) => state.setActiveModuleId);
  const isActive = useNavigationStore((state) => state.activeModuleId === id);

  const { ref, x, scale } = useDockMotion(mouseY);
  const Icon = MODULE_ICONS[id];

  return (
    <button {...props(dockItemStyles.root)} onClick={() => handleActivate(id)} ref={ref}>
      {isActive && <DockMark />}

      <motion.span
        {...props(
          dockItemStyles.icon,
          isActive ? dockItemStyles.iconActive : dockItemStyles.iconInactive
        )}
        style={{ x, scale }}
      >
        <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
      </motion.span>
    </button>
  );
}
