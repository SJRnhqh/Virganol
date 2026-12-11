// apps/ui/src/types/props/workbench.ts
import type { ModuleId } from "../common";

/** Navigation item props of the workbench.
 *
 * 工作台的导航项属性。
 */
export interface DockItemProps {
  /** Module identifier.
   *
   * 模块标识。
   */
  moduleId: ModuleId;
}
