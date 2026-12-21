// apps/ui/src/hooks/hotkeys/useMainLayoutShortcuts.ts
import { useCallback, useEffect, useMemo } from "react";

import { useDockStore, useSettingsStore } from "@/store";
import { handleMainLayoutKeyDown } from "./handleMainLayoutKeyDown";

/** Manages keyboard shortcuts for the application's shell layout.
 *
 * 管理应用的外壳布局快捷键。
 */
export function useMainLayoutShortcuts(): void {
  const toggle = useDockStore((state) => state.toggle);
  const toggleDockSide = useDockStore((state) => state.toggleDockSide);
  const isOpen = useSettingsStore((state) => state.isOpen);
  const open = useSettingsStore((state) => state.open);
  const close = useSettingsStore((state) => state.close);

  const deps = useMemo(
    () => ({
      dock: { toggle, toggleDockSide },
      settings: { isOpen, open, close },
    }),
    [toggle, toggleDockSide, isOpen, open, close]
  );

  const onKeyDown = useCallback(
    (event: KeyboardEvent) => handleMainLayoutKeyDown(event, deps),
    [deps]
  );

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);
}
