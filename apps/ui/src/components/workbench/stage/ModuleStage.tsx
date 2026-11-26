// apps/ui/src/components/workbench/stage/ModuleStage.tsx
import { AnimatePresence, motion } from "framer-motion";
import { Construction } from "lucide-react";
import type { JSX } from "react";

import type { ModuleId } from "@/types";
import { useNavigationStore } from "@/store";
import { MODULE_ICONS } from "@/icons";
import { BotDashboard } from "@/features";
import { DevelopingView } from "./DevelopingView";

/** Module workspace of the workbench.
 *
 * 工作台的模块工作区。
 */
export function ModuleStage(): JSX.Element {
  const activeId = useNavigationStore((state) => state.activeModuleId);

  return (
    <main className="flex-1 h-full bg-main-bg isolate relative min-w-0">
      <AnimatePresence mode="wait">
        <motion.div
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          className="w-full h-full p-6"
          exit={{ opacity: 0, scale: 0.98, filter: "blur(2px)" }}
          initial={{ opacity: 0, scale: 1.01, filter: "blur(4px)" }}
          key={activeId}
          transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
        >
          {renderContent(activeId)}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

/** Assembles the stage content for the given active module.
 *
 * 按激活的模块装配舞台内容。
 */
function renderContent(activeId: ModuleId) {
  switch (activeId) {
    case "spirit":
      return <BotDashboard key="spirit" />;

    case "apiary":
      return (
        <DevelopingView
          icon={Construction}
          key="apiary"
          title="SciApiary (Orchestration Hub)"
        />
      );

    default:
      return (
        <DevelopingView
          icon={MODULE_ICONS[activeId]}
          key={activeId}
          title={activeId}
        />
      );
  }
}
