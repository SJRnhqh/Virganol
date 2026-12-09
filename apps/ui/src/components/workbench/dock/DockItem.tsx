// apps/ui/src/components/workbench/dock/DockItem.tsx
import { props } from "@stylexjs/stylex";
import { motion, type MotionValue } from "motion/react";
import type { JSX } from "react";

import type { ModuleId } from "@/types";
import { useNavigationStore } from "@/store";
import { useDockMotion } from "@/hooks";
import { dockItemStyles } from "@/styles";
import { dockItemIcons } from "@/icons";

interface DockItemProps {
  id: ModuleId;
  mouseY: MotionValue<number>;
}

/** Navigation item of the workbench.
 *
 * 工作台的导航项。
 */
export function DockItem({ id, mouseY }: DockItemProps): JSX.Element {
  const isActive = useNavigationStore((state) => state.activeModuleId === id);
  const handleActivate = useNavigationStore((state) => state.setActiveModuleId);

  const { ref, x, scale } = useDockMotion(mouseY); // TBD

  return (
    <motion.button
      {...props(
        dockItemStyles.root,
        isActive && dockItemStyles.active
      )}
      onClick={() => handleActivate(id)}
      ref={ref}
      style={{ x, scale }}
    >
      {dockItemIcons[id]}
    </motion.button>
  );
}
