// apps/ui/src/icons/modules.ts
import {
  Beer,
  Bot,
  FlaskConical,
  Hexagon,
  type LucideIcon,
  Network,
  ScrollText,
  Warehouse,
} from "lucide-react";

import type { ModuleId } from "@/types";

/** Workbench module identifier icons.
 *
 * 工作台模块标识图标。
 */
export const MODULE_ICONS = {
  spirit: Bot,
  script: ScrollText,
  comb: Hexagon,
  mead: FlaskConical,
  cellar: Warehouse,
  apiary: Network,
  bar: Beer,
} satisfies Record<ModuleId, LucideIcon>;
