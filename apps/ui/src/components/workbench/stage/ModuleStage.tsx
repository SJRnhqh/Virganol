// apps/ui/src/components/workbench/stage/ModuleStage.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { useNavigationStore } from "@/store";
import { moduleStageStyles } from "@/styles";
import { DevelopingView } from "./DevelopingView";

/** Module workspace of the workbench.
 *
 * 工作台的模块工作区。
 */
export function ModuleStage(): JSX.Element {
  const activeModuleId = useNavigationStore((state) => state.activeModuleId);

  return ( // TBD: JSX
    <main {...props(moduleStageStyles.root)} key={activeModuleId}>
      <DevelopingView moduleId={activeModuleId} />
    </main>
  );
}
