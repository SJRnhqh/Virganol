// apps/ui/src/features/bot/styles/settings.ts
import { create } from "@stylexjs/stylex";

/** Spirit settings panel styles.
 *
 * 萃灵设置面板样式。
 */
export const spiritPanelStyles = create({ // TBD
  root: {
    marginInline: "auto",
    height: "100%",
    maxWidth: "56rem",
    width: "100%",
  },
  frame: {
    padding: {
      default: "0.75rem",
      "@media (min-width: 40rem)": "1rem",
    },
    borderColor: "color-mix(in oklab, var(--settings-panel-border) 60%, transparent)",
    borderRadius: "1rem",
    borderStyle: "dashed",
    borderWidth: "2px",
    backgroundColor: "var(--settings-panel-outer-bg)",
    boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  },
});
