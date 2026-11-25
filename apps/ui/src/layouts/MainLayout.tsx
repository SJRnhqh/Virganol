// apps/ui/src/layouts/MainLayout.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { useNavigationStore, useSidebarStore } from "@/store";
import { useKeyboardShortcuts } from "@/hooks";
import { mainLayoutStyles } from "@/styles";
import { MainStage, SettingsModal, Sidebar, WindowHeader } from "@/components";

/** Shell layout of the application.
 *
 * 应用的外壳布局。
 */
export function MainLayout(): JSX.Element {
  const side = useSidebarStore((state) => state.side);
  const activeNavId = useNavigationStore((state) => state.activeNavId);

  useKeyboardShortcuts();

  return (
    <div {...props(mainLayoutStyles.root)}>
      <WindowHeader />

      <div
        {...props(
          mainLayoutStyles.workspace,
          side === "right" && mainLayoutStyles.workspaceMirrored
        )}
      >
        <Sidebar />

        <MainStage activeId={activeNavId} />
      </div>

      <SettingsModal />
    </div>
  );
}
