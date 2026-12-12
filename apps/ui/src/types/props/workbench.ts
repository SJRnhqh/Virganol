// apps/ui/src/types/props/workbench.ts
import type { ModuleId } from "../common";

/** Navigation item props of the workbench.
 *
 * 工作台的导航项属性。
 */
export type DockItemProps = ModuleIdProps;

/** Developing view props of the workbench.
 *
 * 工作台开发中视图属性。
 */
export type DevelopingViewProps = ModuleIdProps;

/** Module identifier props.
 *
 * 模块标识属性。
 */
interface ModuleIdProps {
  /** Module identifier.
   *
   * 模块标识。
   */
  moduleId: ModuleId;
}
