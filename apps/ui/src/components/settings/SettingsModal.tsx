// apps/ui/src/components/settings/SettingsModal.tsx
import { props } from "@stylexjs/stylex";
import { AnimatePresence, motion } from "motion/react";
import type { JSX } from "react";

import { modalBackdrop, paperUnfoldVariants } from "@/lib";
import { useSettingsStore } from "@/store";
import { settingsModalStyles } from "@/styles";
import { SettingsNavigationPane } from "./pane";
import { PanelBoard } from "./panels";

/** Settings modal of the application.
 *
 * 应用的设置模态窗口。
 */
export function SettingsModal(): JSX.Element { // TBD
  const isOpen = useSettingsStore((state) => state.isOpen);
  const close = useSettingsStore((state) => state.close);

  const { backdrop, dialog, root } = settingsModalStyles;

  return (
    <AnimatePresence>
      {isOpen && (
        <div {...props(root)}>
          <motion.div
            {...props(backdrop)}
            animate="visible"
            exit="exit"
            initial="hidden"
            onClick={close}
            variants={modalBackdrop}
          />

          <motion.div
            {...props(dialog)}
            animate="visible"
            exit="exit"
            initial="hidden"
            variants={paperUnfoldVariants}
          >
            <SettingsNavigationPane />
            <PanelBoard />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
