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
    color: colorTokens.fg,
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
export const moduleStageStyles = create({
  root: {
    flex: "1",
  },
});

/** Developing view styles of the workbench.
 *
 * 工作台的开发中视图样式。
 */
export const developingViewStyles = create({ // TBD
  root: {
    paddingInline: 16,
    placeContent: "center",
    alignItems: "center",
    columnGap: 16,
    containerType: "inline-size",
    display: "flex",
    flexWrap: "wrap",
    height: "100%",
  },
  tagline: {
    flexBasis: {
      default: null,
      "@container (max-width: 25rem)": "100%",
    },
    fontStyle: "italic",
    textAlign: {
      default: "start",
      "@container (max-width: 25rem)": "center",
    },
  },
});

/** Module brewing cask icon styles of the workbench.
 *
 * 工作台的模块酿酒桶图标样式。
 */
export const moduleBrewingCaskIconStyles = create({
  root: {
    placeItems: "center",
    display: "grid",
    position: "relative",
  },
  cask: {
    color: colorTokens.developingBarrel,
    height: 80,
    width: 80,
  },
  seal: {
    position: "absolute",
  },
});

/** Brewing bubbles icon styles of the workbench.
 *
 * 工作台的酿酒气泡图标样式。
 */
export const brewingBubblesIconStyles = create({
  bubble: {
    animationDuration: "4s",
    animationIterationCount: "infinite",
    animationName: keyframes({
      "0%": {
        opacity: 0,
        transform: "translateY(0) scale(0.6)",
      },
      "12%": {
        opacity: 0.9,
      },
      "38%": {
        opacity: 0.85,
        transform: "translateY(-11px) scale(1)",
      },
      "78%, 100%": {
        opacity: 0,
        transform: "translateY(-24px) scale(1.08)",
      },
    }),
    animationTimingFunction: "linear",
    transformOrigin: "center bottom",
    color: colorTokens.developingBubble,
    opacity: 0,
    position: "absolute",
    bottom: "calc(100% - 0.25rem)",
    strokeWidth: 4,
  },
  large: {
    animationDelay: "-1.85s",
    rotate: "-18deg",
    height: 9,
    width: 9,
  },
  medium: {
    animationDelay: "-0.4s",
    rotate: "22deg",
    height: 7,
    width: 7,
  },
  small: {
    animationDelay: "-3.25s",
    rotate: "-3deg",
    height: 6,
    width: 6,
  },
});
