// apps/ui/src/types/state/navigation.ts
import type { ModuleId } from "../common";

/** Workbench navigation state.
 *
 * 工作台导航状态。
 */
export interface NavigationState {
  /** Active module identifier.
   *
   * 当前模块标识。
   */
  activeModuleId: ModuleId;
  /** Sets the active module.
   *
   * 设置当前模块。
   */
  setActiveModuleId: (moduleId: ModuleId) => void;
}
