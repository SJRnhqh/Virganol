// apps/ui/src/components/workbench/MainWorkbench.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { useDockStore } from "@/store";
import { mainWorkbenchStyles } from "@/styles";
import { NavigationDock } from "./dock";
import { ModuleStage } from "./stage";

/** Main workbench of the application.
 *
 * 应用的主工作台。
 */
export function MainWorkbench(): JSX.Element {
  const dockSide = useDockStore((state) => state.dockSide);

  const { root, mirrored } = mainWorkbenchStyles;

  return (
    <div {...props(root, dockSide === "right" && mirrored)}>
      <NavigationDock />
      <ModuleStage />
    </div>
  );
}
