// apps/ui/src/styles/settings.ts
import { create } from "@stylexjs/stylex";

/** Settings modal styles of the application.
 *
 * 应用的设置模态窗口样式。
 */
export const settingsModalStyles = create({ // TBD
  root: {
    inset: 0,
    padding: "1rem",
    alignItems: "center",
    display: "flex",
    isolation: "isolate",
    justifyContent: "center",
    position: "fixed",
    zIndex: 100,
  },
  backdrop: {
    inset: 0,
    backgroundColor: "var(--color-settings-outlay)",
    position: "absolute",
  },
  dialog: {
    borderRadius: "1.5rem",
    overflow: "hidden",
    boxShadow: "0 35px 60px -15px rgb(0 0 0 / 0.3)",
    display: "flex",
    position: "relative",
    transformOrigin: "center",
    height: "100%",
    maxHeight: "40rem",
    maxWidth: "55rem",
    minHeight: 0,
    minWidth: 0,
    width: "100%",
  },
});

/** Settings navigation pane styles of the application.
 *
 * 设置的导航窗格样式。
 */
export const settingsNavigationPaneStyles = create({ // TBD
  root: {
    paddingBlock: "2rem",
    backgroundColor: "var(--color-settings-sidebar)",
    display: "flex",
    flexDirection: "column",
    zIndex: 10,
    width: "15rem",
  },
  header: {
    paddingInline: "1.75rem",
    marginBottom: "1.5rem",
  },
  title: {
    color: "var(--color-settings-sidebar-fg)",
    fontSize: "1.25rem",
    fontWeight: 600,
    letterSpacing: "-0.025em",
    lineHeight: "1.75rem",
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

/** Navigation styles of the settings.
 *
 * 设置的导航列表样式。
 */
export const settingsNavigationStyles = create({ // TBD
  root: {
    flex: "1",
    gap: "0.375rem",
    paddingInline: "0.75rem",
    display: "flex",
    flexDirection: "column",
  },
});
