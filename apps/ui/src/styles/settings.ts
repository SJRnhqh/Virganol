// apps/ui/src/styles/settings.ts
import { create } from "@stylexjs/stylex";

import { colorTokens } from "./token.stylex";

const foldedDialog = "perspective(1200px) translateY(30px) scale(0.94) rotateX(30deg)"; // TBD

/** Settings modal styles of the application.
 *
 * 应用的设置模态窗口样式。
 */
export const settingsModalStyles = create({ // TBD
  root: {
    inset: 0,
    placeItems: "center",
    backgroundColor: {
      "@starting-style": "transparent",
      default: "var(--color-settings-outlay)",
    },
    display: "grid",
    position: "fixed",
    transitionDuration: "200ms",
    transitionProperty: "background-color",
    transitionTimingFunction: "ease-out",
    zIndex: 100, // TBD
  },
  rootClosing: {
    backgroundColor: "transparent",
    transitionTimingFunction: "ease-in",
  },
  dialog: {
    borderRadius: "1.5rem",
    overflow: "hidden",
    boxShadow: "0 35px 60px -15px rgb(0 0 0 / 0.3)",
    display: "flex",
    opacity: { "@starting-style": 0, default: 1 },
    position: "relative",
    transform: {
      "@starting-style": foldedDialog,
      default: "perspective(1200px) translateY(0) scale(1) rotateX(0deg)",
    },
    transformOrigin: "center",
    transitionDuration: "600ms",
    transitionProperty: "opacity, transform",
    transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1)",
    height: "100%",
    maxHeight: "40rem",
    maxWidth: "55rem",
    minHeight: 0,
    minWidth: 0,
    width: "100%",
  },
  dialogClosing: {
    opacity: 0,
    transform: foldedDialog,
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
