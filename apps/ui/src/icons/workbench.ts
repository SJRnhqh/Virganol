// apps/ui/src/icons/workbench.ts
import { props } from "@stylexjs/stylex";
import { Bubbles } from "lucide-react";
import { createElement, Fragment, type ReactElement } from "react";

import type { ModuleId } from "@/types";
import { useNavigationStore } from "@/store";
import { developingViewIconStyles, dockItemIconStyles } from "@/styles";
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

/** Developing view icon of the workbench.
 *
 * 工作台的开发中视图图标。
 */
export const DevelopingViewIcon = (): ReactElement => {
  // TBD
  return createElement(
    "span",
    props(developingViewIconStyles.shared, developingViewIconStyles.root),
    createElement(ModuleBrewingCask),
    createElement(Bubbles, props(developingViewIconStyles.bubble))
  );
};

/** Module brewing cask icon of the workbench.
 *
 * 工作台的模块酿酒桶图标。
 */
const ModuleBrewingCask = (): ReactElement => {
  //TBD
  const activeModuleId = useNavigationStore((state) => state.activeModuleId);

  return createElement(
    Fragment,
    null,
    createElement(
      HollowBrewingCask,
      props(developingViewIconStyles.shared, developingViewIconStyles.cask)
    ),
    createElement(MODULE_ICONS[activeModuleId], props(developingViewIconStyles.moduleIcon))
  );
};
