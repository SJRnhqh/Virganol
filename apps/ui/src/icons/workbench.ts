// apps/ui/src/icons/workbench.ts
import { props } from "@stylexjs/stylex";
import { Bubbles } from "lucide-react";
import { createElement, Fragment, type ReactElement } from "react";

import type { ModuleId } from "@/types";
import { useNavigationStore } from "@/store";
import {
  brewingBubblesIconStyles,
  dockItemIconStyles,
  moduleBrewingCaskIconStyles,
} from "@/styles";
import { HollowBrewingCask } from "./HollowBrewingCask";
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

/** Module brewing cask icon of the workbench.
 *
 * 工作台的模块酿酒桶图标。
 */
export const ModuleBrewingCaskIcon = (): ReactElement => {
  // TBD
  const activeModuleId = useNavigationStore((state) => state.activeModuleId);

  return createElement(
    Fragment,
    null,
    createElement(HollowBrewingCask, props(moduleBrewingCaskIconStyles.cask)),
    createElement(MODULE_ICONS[activeModuleId], props(moduleBrewingCaskIconStyles.moduleIcon))
  );
};

/** Brewing bubbles icon of the workbench.
 *
 * 工作台的酿酒气泡图标。
 */
export const BrewingBubblesIcon = (): ReactElement =>
  // TBD
  createElement(Bubbles, props(brewingBubblesIconStyles.root));
