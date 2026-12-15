// apps/ui/src/components/workbench/stage/ModuleStage.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { moduleStageStyles } from "@/styles";
import { DevelopingView } from "./DevelopingView";

/** Module workspace of the workbench.
 *
 * 工作台的模块工作区。
 */
export function ModuleStage(): JSX.Element {
  const { root } = moduleStageStyles;

  return (
    <main {...props(root)}>
      <DevelopingView />
    </main>
  );
}
