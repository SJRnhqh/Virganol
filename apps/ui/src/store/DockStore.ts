// apps/ui/src/store/DockStore.ts
import { create } from "zustand";

import type { DockState } from "@/types";
import { createDisclosure } from "./createDisclosure";

/** State container of the dock.
 *
 * 导航坞的状态容器。
 */
export const useDockStore = create<DockState>((set) => ({
  isOpen: true,
  ...createDisclosure(set),

  dockSide: "left",
  toggleDockSide: () =>
    set((state) => ({
      dockSide: state.dockSide === "left" ? "right" : "left",
    })),
}));
