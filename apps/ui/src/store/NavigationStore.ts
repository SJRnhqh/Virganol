// apps/ui/src/store/NavigationStore.ts
import { create } from "zustand";

import type { NavigationState } from "@/types";
import { MODULE_IDS } from "@/constants";

/** State container of the workbench navigation.
 *
 * 工作台导航的状态容器。
 */
export const useNavigationStore = create<NavigationState>((set) => ({
  activeModuleId: MODULE_IDS[0],
  setActiveModuleId: (moduleId) => set({ activeModuleId: moduleId }),
}));
