// apps/ui/src/icons/workbench.ts
import { props } from "@stylexjs/stylex";
import { Circle } from "lucide-react";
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
  const activeModuleId = useNavigationStore((state) => state.activeModuleId);

  const { root, cask, seal } = moduleBrewingCaskIconStyles;

  return createElement(
    "span",
    props(root),
    createElement(HollowBrewingCask, props(cask)),
    createElement(MODULE_ICONS[activeModuleId], props(seal)),
    createElement(BrewingBubblesIcon)
  );
};

/** Brewing bubbles icon of the workbench.
 *
 * 工作台的酿酒气泡图标。
 */
const BrewingBubblesIcon = (): ReactElement => {
  const { bubble, large, medium, small } = brewingBubblesIconStyles;

  return createElement(
    Fragment,
    null,
    createElement(Circle, props(bubble, large)),
    createElement(Circle, props(bubble, medium)),
    createElement(Circle, props(bubble, small))
  );
};
