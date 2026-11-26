// apps/ui/src/types/navigation.ts
import type { LucideIcon } from "lucide-react";

import type { ModuleId } from "./common";

/** Presentation config of a workbench navigation item.
 *
 * 工作台导航项的展示配置。
 */
export interface NavItemConfig {
  /** The navigation item identifier.
   *
   * 导航项标识。
   */
  id: ModuleId;
  /** Full name shown in the tooltip.
   *
   * Tooltip 中显示的完整名。
   *
   * TODO: No consumer yet; keep or drop.
   *
   * TODO：暂无消费方，去留待定。
   */
  fullName?: string;
  /** Displayed icon.
   *
   * 显示图标。
   */
  icon: LucideIcon;
  /** Item description.
   *
   * 条目描述。
   *
   * TODO: No consumer yet; keep or drop.
   *
   * TODO：暂无消费方，去留待定。
   */
  description?: string;
}
