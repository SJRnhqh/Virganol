// apps/ui/src/icons/workbench.ts
import { props } from "@stylexjs/stylex";
import { createElement, type ReactElement } from "react";

import type { ModuleId } from "@/types";
import { dockItemIconStyles } from "@/styles";
import { MODULE_ICONS } from "./modules";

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
