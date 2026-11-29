// apps/ui/src/icons/modules.ts
import { props } from "@stylexjs/stylex";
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
import { createElement, type ReactElement } from "react";

import type { ModuleId } from "@/types";
import { dockItemIconStyles } from "@/styles";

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

/** Navigation item icons of the workbench.
 *
 * 工作台的导航项图标。
 */
export const dockItemIcons = Object.fromEntries(
  Object.entries(MODULE_ICONS).map(([id, Icon]) => [
    id,
    createElement(Icon, props(dockItemIconStyles.icon)),
  ])
) as Record<ModuleId, ReactElement>;
