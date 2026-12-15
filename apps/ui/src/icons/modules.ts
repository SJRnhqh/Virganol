// apps/ui/src/icons/modules.ts
import {
  Beer,
  Bot,
  Castle,
  FlaskConical,
  Hexagon,
  type LucideIcon,
  Network,
  ScrollText,
  Warehouse,
} from "lucide-react";

import type { ModuleId } from "@/types";

/** Module identifier icons.
 *
 * 模块标识图标。
 */
export const MODULE_ICONS = {
  manor: Castle,
  spirit: Bot,
  script: ScrollText,
  comb: Hexagon,
  mead: FlaskConical,
  cellar: Warehouse,
  apiary: Network,
  bar: Beer,
} satisfies Record<ModuleId, LucideIcon>;
