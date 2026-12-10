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
export const navigationDockStyles = create({ // TBD
  root: {
    display: "flex",
    flexShrink: 0,
    position: "relative",
    transitionDuration: "0.5s",
    transitionProperty: "width",
    transitionTimingFunction: "ease-in-out",
    zIndex: 40,
    height: "100%",
    width: "4.5rem",
  },
  rootClosed: {
    overflow: "hidden",
    width: 0,
  },
  rootOpen: {
    overflow: "visible",
  },
  alignLeft: {
    justifyContent: "flex-start",
  },
  alignRight: {
    justifyContent: "flex-end",
  },
  dock: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    justifyContent: "center",
    transform: "translateZ(0)",
    transitionProperty: "all",
    transitionTimingFunction: "ease-in-out",
    willChange: "transform",
    height: "100%",
    width: "4.5rem",
  },
  dockOpen: {
    opacity: 1,
    transform: "translateX(0)",
    transitionDelay: "0.2s",
    transitionDuration: "0.5s",
    transitionTimingFunction: "ease-out",
  },
  dockClosed: {
    opacity: 0,
    transitionDelay: "0s",
    transitionDuration: "0.2s",
    transitionTimingFunction: "ease-in",
  },
  dockClosedLeft: {
    transform: "translateX(-2.5rem)",
  },
  dockClosedRight: {
    transform: "translateX(2.5rem)",
  },
  navigation: {
    borderColor: "var(--sidebar-border)",
    borderStyle: "solid",
    gap: "1.25rem",
    paddingBlock: '2rem',
    paddingInline: '0.75rem',
    alignItems: "center",
    backgroundColor: "var(--sidebar-bg)",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    width: "100%",
  },
  navigationLeft: {
    borderBottomLeftRadius: '0',
    borderBottomRightRadius: '1.5rem',
    borderBottomWidth: '1px',
    borderLeftWidth: '0',
    borderRightWidth: '1px',
    borderTopLeftRadius: '0',
    borderTopRightRadius: '1.5rem',
    borderTopWidth: '1px',
  },
  navigationRight: {
    borderBottomLeftRadius: '1.5rem',
    borderBottomRightRadius: '0',
    borderBottomWidth: '1px',
    borderLeftWidth: '1px',
    borderRightWidth: '0',
    borderTopLeftRadius: '1.5rem',
    borderTopRightRadius: '0',
    borderTopWidth: '1px',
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
    backgroundColor: colorTokens.dockBgActive,
    position: "absolute",
    transitionDuration: "0.25s",
    transitionProperty: "transform",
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
