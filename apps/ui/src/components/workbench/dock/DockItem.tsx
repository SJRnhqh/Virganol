// apps/ui/src/components/workbench/dock/DockItem.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import type { ModuleId } from "@/types";
import { useNavigationStore } from "@/store";
import { dockItemStyles } from "@/styles";
import { dockItemIcons } from "@/icons";

interface DockItemProps {
  id: ModuleId;
}

/** Navigation item of the workbench.
 *
 * 工作台的导航项。
 */
export function DockItem({ id }: DockItemProps): JSX.Element {
  const isActive = useNavigationStore((state) => state.activeModuleId === id);
  const handleActivate = useNavigationStore((state) => state.setActiveModuleId);

  return (
    <button
      {...props(
        dockItemStyles.root,
        isActive && dockItemStyles.active
      )}
      onClick={() => handleActivate(id)}
    >
      {dockItemIcons[id]}
    </button>
  );
}
