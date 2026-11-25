// apps/ui/src/components/workbench/dock/DockMark.tsx
import { props } from "@stylexjs/stylex";
import { motion } from "framer-motion";
import type { JSX } from "react";

import { useSidebarStore } from "@/store";
import { dockMarkStyles } from "@/styles";

/** Navigation mark of the workbench.
 *
 * 工作台的导航标记。
 */
export function DockMark(): JSX.Element { // TBD
  const side = useSidebarStore((state) => state.side);

  return (
    <motion.div
      {...props(
        dockMarkStyles.root,
        side === "left" ? dockMarkStyles.left : dockMarkStyles.right
      )}
      layoutId="active-pill"
      transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.2 }}
    />
  );
}
