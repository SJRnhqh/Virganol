// apps/ui/src/components/workbench/stage/ModuleStage.tsx
import { AnimatePresence, motion } from "motion/react";
import type { JSX } from "react";

import { useNavigationStore } from "@/store";
import { MODULE_ICONS } from "@/icons";
import { DevelopingView } from "./DevelopingView";

/** Module workspace of the workbench.
 *
 * 工作台的模块工作区。
 */
export function ModuleStage(): JSX.Element {
  const activeModuleId = useNavigationStore((state) => state.activeModuleId);

  return (
    <main className="flex-1 h-full bg-main-bg isolate relative min-w-0">
      <AnimatePresence mode="wait">
        <motion.div
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          className="w-full h-full p-6"
          exit={{ opacity: 0, scale: 0.98, filter: "blur(2px)" }}
          initial={{ opacity: 0, scale: 1.01, filter: "blur(4px)" }}
          key={activeModuleId}
          transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
        >
          <DevelopingView icon={MODULE_ICONS[activeModuleId]} title={activeModuleId} />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
