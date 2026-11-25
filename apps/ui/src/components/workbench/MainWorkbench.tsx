// apps/ui/src/components/workbench/MainWorkbench.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { useNavigationStore, useSidebarStore } from "@/store";
import { mainLayoutStyles } from "@/styles";
import { NavigationDock } from "./dock";
import { MainStage } from "./MainStage";

/** Main workbench of the application.
 *
 * 应用的主工作台。
 */
export function MainWorkbench(): JSX.Element {
  const side = useSidebarStore((state) => state.side);
  const activeNavId = useNavigationStore((state) => state.activeNavId);

  return (
    <div
      {...props(
        mainLayoutStyles.workspace,
        side === "right" && mainLayoutStyles.workspaceMirrored
      )}
    >
      <NavigationDock />
      <MainStage activeId={activeNavId} />
    </div>
  );
}
