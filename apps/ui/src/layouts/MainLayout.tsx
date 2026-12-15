// apps/ui/src/layouts/MainLayout.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { useKeyboardShortcuts } from "@/hooks";
import { mainLayoutStyles } from "@/styles";
import { MainWorkbench, SettingsModal, WindowHeader } from "@/components";

/** Shell layout of the application.
 *
 * 应用的外壳布局。
 */
export function MainLayout(): JSX.Element {
  useKeyboardShortcuts(); // TBD

  const { root } = mainLayoutStyles;

  return (
    <div {...props(root)}>
      <WindowHeader />
      <MainWorkbench />
      <SettingsModal />
    </div> // TBD SettingsModal
  );
}
