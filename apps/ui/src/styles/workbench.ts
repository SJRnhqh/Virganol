// apps/ui/src/styles/workbench.ts
import { create } from "@stylexjs/stylex";

import { colorTokens } from "./token.stylex";

/** Main workbench styles of the application.
 *
 * 应用的主工作台样式。
 */
export const mainWorkbenchStyles = create({
  root: {
    flex: "1",
    display: "flex",
  },
  mirrored: {
    flexDirection: "row-reverse",
  },
});

/** Navigation dock styles of the workbench.
 *
 * 工作台的导航坞样式。
 */
export const navigationDockStyles = create({
  root: {
    transition: "width 0.5s ease-in-out",
    alignItems: "center",
    display: "grid",
    width: "4.5rem",
  },
  closed: {
    overflow: "hidden",
    width: 0,
  },
  dockedLeft: {
    justifyContent: "end",
  },
  navigation: {
    gap: "1.25rem", // TBD
    paddingBlock: "2rem", // TBD
    paddingInline: "0.75rem", // TBD
    backgroundColor: colorTokens.dockBg,
    display: "grid",
    justifyItems: "center",
    position: "relative",
    width: "4.5rem", // TBD
  },
  capsuleLeft: {
    borderBottomRightRadius: "1.5rem", // TBD
    borderTopRightRadius: "1.5rem", // TBD
  },
  capsuleRight: {
    borderBottomLeftRadius: "1.5rem", // TBD
    borderTopLeftRadius: "1.5rem", // TBD
  },
});

/** Navigation item styles of the workbench.
 *
 * 工作台的导航项样式。
 */
export const dockItemStyles = create({
  root: {
    borderRadius: "1rem", // TBD
    placeItems: "center",
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        "@media (hover: hover)": colorTokens.dockBgHover,
      },
    },
    color: {
      default: colorTokens.dockIcon,
      ":hover": {
        default: null,
        "@media (hover: hover)": colorTokens.dockIconHover,
      },
    },
    display: "grid",
    height: "2.75rem", // TBD
    width: "2.75rem", // TBD
  },
  active: {
    backgroundColor: colorTokens.dockBgActive,
    color: colorTokens.dockIconActive,
  },
});

/** Navigation item icon styles of the workbench.
 *
 * 工作台的导航项图标样式。
 */
export const dockItemIconStyles = create({
  icon: {
    height: 18,
    width: 18,
  },
});

/** Navigation mark styles of the workbench.
 *
 * 工作台的导航标记样式。
 */
export const dockMarkStyles = create({
  root: {
    borderRadius: "0.125rem",
    transition: "transform 0.25s",
    backgroundColor: colorTokens.dockBgActive,
    position: "absolute",
    height: "1.75rem", // TBD
    top: "2.5rem", // TBD
    width: "0.25rem", // TBD
  },
  offset: (activeIndex: number) => ({
    transform: `translateY(calc(${activeIndex} * 4rem))`, // TBD
  }),
  left: {
    right: 0,
  },
  right: {
    left: 0,
  },
});
