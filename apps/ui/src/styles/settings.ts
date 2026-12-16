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
