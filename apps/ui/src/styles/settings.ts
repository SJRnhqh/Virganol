// apps/ui/src/styles/settings.ts
import { create } from "@stylexjs/stylex";

import { colorTokens } from "./token.stylex";

/** Settings modal styles of the application.
 *
 * 应用的设置模态窗口样式。
 */
export const settingsModalStyles = create({
  root: {
    margin: "auto", // TBD: Tailwind Preflight
    borderRadius: "1.25rem",
    outline: "none",
    display: "flex",
    opacity: { "@starting-style": 0, default: 1 },
    transform: {
      "@starting-style": "perspective(1200px) translateY(30px) rotateX(30deg)",
      default: "perspective(1200px) translateY(0) rotateX(0deg)",
    },
    transitionDuration: "600ms",
    transitionProperty: "opacity, transform",
    transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1)",
    height: "85%",
    width: "70%",
    "::backdrop": {
      backgroundColor: "transparent",
    },
  },
  closing: {
    opacity: 0,
    transform: "perspective(1200px) translateY(30px) rotateX(30deg)",
    transitionDuration: "350ms",
    transitionTimingFunction: "cubic-bezier(0.32, 0, 0.67, 0)",
  },
});

/** Settings navigation pane styles.
 *
 * 设置导航窗格样式。
 */
export const settingsNavigationPaneStyles = create({
  root: {
    paddingBlock: "1rem", // TBD
    backgroundColor: colorTokens.settingsPaneBg,
    display: "flex",
    flexDirection: "column",
    width: "20%", // TBD
  },
  label: {
    paddingInline: "1.5rem", // TBD
    color: colorTokens.settingsPaneFg,
    marginBottom: "1rem", // TBD
  },
  tabs: {
    gap: "0.375rem", // TBD
    paddingInline: "0.75rem", // TBD
    display: "grid",
  },
});

/** Settings tab item styles.
 *
 * 设置页签项样式。
 */
export const settingsTabItemStyles = create({
  root: {
    borderRadius: "0.75rem", // TBD
    gap: "0.75rem", // TBD
    paddingBlock: "0.625rem", // TBD
    paddingInline: "1rem", // TBD
    alignItems: "center",
    backgroundColor: {
      default: "transparent",
      ":hover": colorTokens.settingsTabBgHover,
    },
    color: {
      default: colorTokens.settingsTabFg,
      ":hover": colorTokens.settingsPaneFg,
    },
    display: "flex",
    fontSize: "0.875rem", // TBD
    lineHeight: "1.25rem", // TBD
  },
  active: {
    backgroundColor: colorTokens.settingsTabBgActive,
    color: colorTokens.fg,
  },
});

/** Settings tab item icon styles.
 *
 * 设置页签项图标样式。
 */
export const settingsTabItemIconStyles = create({
  icon: {
    height: "1.125rem", // TBD
    width: "1.125rem", // TBD
  },
});

/** Content panel styles of the settings.
 *
 * 设置的内容面板样式。
 */
export const settingsPanelBoardStyles = create({ // TBD
  root: {
    flex: "1",
    backgroundColor: "var(--color-settings-panel-bg)",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    zIndex: 0,
    minHeight: 0,
    minWidth: 0,
  },
  content: {
    padding: "2rem",
    flex: "1",
    minHeight: 0,
    overflowY: "auto",
  },
});
