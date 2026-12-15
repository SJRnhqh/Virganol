// apps/ui/src/hooks/hotkeys/useMainLayoutShortcuts.ts
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useDockStore, useSettingsStore } from "@/store";
import { handleKeyDown } from "./handleKeyDown";

/** Manages keyboard shortcuts for the application's shell layout.
 *
 * 管理应用的外壳布局快捷键。
 */
export function useMainLayoutShortcuts() { // TBD
  const { isOpen, open, close } = useSettingsStore(
    useShallow((state) => ({
      isOpen: state.isOpen,
      open: state.open,
      close: state.close,
    })),
  );
  const { toggle, toggleDockSide } = useDockStore(
    useShallow((state) => ({
      toggle: state.toggle,
      toggleDockSide: state.toggleDockSide,
    })),
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) =>
      handleKeyDown(event, {
        settings: { isOpen, open, close },
        dock: { toggle, toggleDockSide },
      });

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, open, close, toggle, toggleDockSide]);
}
