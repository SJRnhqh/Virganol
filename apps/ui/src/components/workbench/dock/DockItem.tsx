// apps/ui/src/components/workbench/dock/DockItem.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import type { DockItemProps } from "@/types";
import { useNavigationStore } from "@/store";
import { dockItemStyles } from "@/styles";
import { dockItemIcons } from "@/icons";

/** Navigation item of the workbench.
 *
 * 工作台的导航项。
 */
export function DockItem({ moduleId }: DockItemProps): JSX.Element {
  const isActive = useNavigationStore((state) => state.activeModuleId === moduleId);
  const handleActivate = useNavigationStore((state) => state.setActiveModuleId);

  return (
    <button
      {...props(
        dockItemStyles.root,
        isActive && dockItemStyles.active
      )}
      onClick={() => handleActivate(moduleId)}
    >
      {dockItemIcons[moduleId]}
    </button>
  );
}
