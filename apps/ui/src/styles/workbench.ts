// apps/ui/src/styles/workbench.ts
import { create, keyframes } from "@stylexjs/stylex";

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
    width: "4rem",
  },
  closed: {
    width: 0,
  },
  dockedLeft: {
    justifyContent: "end",
  },
  navigation: {
    gap: "0.75rem",
    paddingBlock: "1rem",
    paddingInline: "0.75rem",
    backgroundColor: colorTokens.dockBg,
    display: "grid",
    justifyItems: "center",
    position: "relative",
  },
  capsuleLeft: {
    borderBottomRightRadius: "1.25rem",
    borderTopRightRadius: "1.25rem",
  },
  capsuleRight: {
    borderBottomLeftRadius: "1.25rem",
    borderTopLeftRadius: "1.25rem",
  },
});

/** Navigation item styles of the workbench.
 *
 * 工作台的导航项样式。
 */
export const dockItemStyles = create({
  root: {
    borderRadius: "0.875rem",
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
    height: "2.5rem",
    width: "2.5rem",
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
    height: 16,
    width: 16,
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
    height: "1.5rem",
    top: "1.5rem",
    width: "0.25rem",
  },
  offset: (activeIndex: number) => ({
    transform: `translateY(calc(${activeIndex} * 3.25rem))`,
  }),
  left: {
    right: "0.0625rem",
  },
  right: {
    left: "0.0625rem",
  },
});

/** Module workspace styles of the workbench.
 *
 * 工作台的模块工作区样式。
 */
export const moduleStageStyles = create({ // TBD: styles
  root: {
    padding: "1.5rem",
    flex: "1",
    animationDuration: "0.15s",
    animationName: keyframes({
      from: {
        filter: "blur(4px)",
        opacity: 0,
        transform: "scale(1.01)",
      },
      to: {
        filter: "blur(0px)",
        opacity: 1,
        transform: "scale(1)",
      },
    }),
    animationTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
    backgroundColor: colorTokens.bg,
    isolation: "isolate",
    position: "relative",
    height: "100%",
    minWidth: 0,
    width: "100%",
  },
});

/** Developing view styles of the workbench.
 *
 * 工作台的开发中视图样式。
 */
export const developingViewStyles = create({ // TBD: styles
  root: {
    alignItems: "center",
    animationDuration: "0.5s",
    animationName: keyframes({
      from: {
        opacity: 0,
        transform: "scale(0.95)",
      },
      to: {
        opacity: 1,
        transform: "scale(1)",
      },
    }),
    backgroundColor: colorTokens.bg,
    display: "flex",
    flexDirection: "column",
    height: "100%",
    justifyContent: "center",
    width: "100%",
  },
  illustration: {
    marginBottom: "1.5rem",
    position: "relative",
  },
  icon: {
    color: colorTokens.fg,
    height: 80,
    width: 80,
  },
  rocket: {
    animationDuration: "1s",
    animationIterationCount: "infinite",
    animationName: keyframes({
      "0%, 100%": {
        animationTimingFunction: "cubic-bezier(0.8, 0, 1, 1)",
        transform: "translateY(-25%)",
      },
      "50%": {
        animationTimingFunction: "cubic-bezier(0, 0, 0.2, 1)",
        transform: "none",
      },
    }),
    color: colorTokens.developingRocket,
    height: 24,
    position: "absolute",
    right: "-0.5rem",
    top: "-0.5rem",
    width: 24,
  },
  title: {
    color: colorTokens.fg,
    fontSize: "1.25rem",
    fontWeight: 500,
    letterSpacing: "-0.025em",
    lineHeight: "1.75rem",
  },
  description: {
    color: colorTokens.fg,
    fontSize: "0.875rem",
    fontStyle: "italic",
    fontWeight: 300,
    lineHeight: "1.25rem",
    marginTop: "0.5rem",
  },
});
