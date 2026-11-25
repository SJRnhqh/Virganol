// apps/ui/src/styles/workbench.ts
import { create } from "@stylexjs/stylex";

/** Navigation sidebar styles of the workbench.
 *
 * 工作台的导航侧栏样式。
 */
export const sidebarStyles = create({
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
  dockLeft: {
    justifyContent: "flex-start",
  },
  dockRight: {
    justifyContent: "flex-end",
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
