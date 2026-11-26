// apps/ui/src/store/NavigationStore.ts
import { create } from "zustand";

import type { NavigationState } from "@/types";
import { NAV_ITEMS } from "@/constants";

/** State container of the workbench navigation.
 *
 * 工作台导航的状态容器。
 */
export const useNavigationStore = create<NavigationState>((set) => ({
  activeModuleId: NAV_ITEMS[0].id,
  setActiveModuleId: (moduleId) => set({ activeModuleId: moduleId }),
}));
