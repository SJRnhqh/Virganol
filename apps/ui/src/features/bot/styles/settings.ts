// apps/ui/src/features/bot/styles/settings.ts
import { create } from "@stylexjs/stylex";

/** Spirit settings panel styles.
 *
 * 萃灵设置面板样式。
 */
export const spiritPanelStyles = create({
  root: {
    padding: "1rem",
    borderColor: "color-mix(in oklab, #e3bd8d 60%, transparent)", // TBD: 鹿角棕（Antlers Brown）
    borderRadius: "0.875rem",
    borderStyle: "dashed",
    borderWidth: "1px",
    backgroundColor: "#f9f1db", // TBD: 蚌肉白（Clam Meat White）
  },
});

/** Spirit provider settings styles.
 *
 * 萃灵供应商设置样式。
 */
export const llmProvidersStyles = create({ // TBD
  root: {
    padding: "0.25rem",
    marginInline: "auto",
    color: "var(--settings-panel-fg)",
    maxWidth: "48rem",
    width: "100%",
  },
  list: {
    borderColor: "color-mix(in oklab, #e3bd8d 20%, transparent)", // 鹿角棕（Antlers Brown）
    borderRadius: "0.5rem",
    borderStyle: "solid",
    borderWidth: "1px",
    overflow: "hidden",
    backgroundColor: "var(--settings-panel-inner-bg)",
    boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  },
});

/** Provider title styles.
 *
 * 供应商标题样式。
 */
export const providerTitleStyles = create({ // TBD
  root: {
    paddingInline: "0.25rem",
    alignItems: "center",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "0.75rem",
  },
  title: {
    fontSize: "1.125rem",
    fontWeight: 700,
    letterSpacing: "-0.025em",
    lineHeight: "1.75rem",
  },
  controls: {
    gap: "0.5rem",
    alignItems: "center",
    display: "flex",
  },
  phaseIcon: {
    color: "color-mix(in oklab, var(--settings-panel-fg) 40%, transparent)",
    height: "1.25rem",
    width: "1.25rem",
  },
  refreshButton: {
    padding: "0.25rem",
    borderRadius: "0.375rem",
    backgroundColor: {
      default: "transparent",
      ":disabled:hover": "transparent",
      ":hover": "color-mix(in oklab, var(--settings-panel-fg) 8%, transparent)",
    },
    color: {
      default: "color-mix(in oklab, var(--settings-panel-fg) 40%, transparent)",
      ":disabled:hover": "color-mix(in oklab, var(--settings-panel-fg) 40%, transparent)",
      ":hover": "color-mix(in oklab, var(--settings-panel-fg) 70%, transparent)",
    },
    cursor: {
      default: "pointer",
      ":disabled": "not-allowed",
    },
    opacity: {
      default: 1,
      ":disabled": 0.3,
    },
    transitionDuration: "150ms",
    transitionProperty: "color, background-color, border-color, text-decoration-color, fill, stroke",
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
  },
  refreshIcon: {
    height: "1rem",
    width: "1rem",
  },
});

/** Provider list styles.
 *
 * 供应商列表样式。
 */
export const providerListStyles = create({ // TBD
  item: {
    borderBottomColor: "color-mix(in oklab, #e3bd8d 30%, transparent)", // 鹿角棕（Antlers Brown）
    borderBottomStyle: "solid",
    borderBottomWidth: "1px",
  },
  lastItem: {
    borderBottomWidth: 0,
  },
});
