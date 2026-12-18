// apps/ui/src/components/settings/SettingsModal.tsx
import { props } from "@stylexjs/stylex";
import { type JSX, type MouseEvent, useLayoutEffect, useRef, useState } from "react";

import { useSettingsStore } from "@/store";
import { settingsModalStyles } from "@/styles";
import { SettingsNavigationPane } from "./pane";
import { PanelBoard } from "./panels";

/** Settings modal of the application.
 *
 * 应用的设置模态窗口。
 */
export function SettingsModal(): JSX.Element | null { // TBD
  const isOpen = useSettingsStore((state) => state.isOpen);
  const close = useSettingsStore((state) => state.close);

  const { dialogRef, shouldRender } = useAnimatedPresence(isOpen);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) close();
  };

  const { root, rootClosing, dialog, dialogClosing } = settingsModalStyles;

  return shouldRender ? (
    <div {...props(root, !isOpen && rootClosing)} onClick={handleBackdropClick}>
      <div {...props(dialog, !isOpen && dialogClosing)} ref={dialogRef}>
        <SettingsNavigationPane />
        <PanelBoard />
      </div>
    </div>
  ) : null;
}

/** Coordinates animated presence.
 *
 * 协调动画挂载。
 */
function useAnimatedPresence(isOpen: boolean) {
  // TBD: Private
  const dialogRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(isOpen);

  if (isOpen && !mounted) setMounted(true);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const root = dialog?.parentElement;
    if (isOpen || !dialog || !root) return;

    // Ignore animations inside the active settings panel.
    const transitions = [...root.getAnimations(), ...dialog.getAnimations()].filter(
      (animation) => animation instanceof CSSTransition
    );

    let cancelled = false;
    void Promise.allSettled(transitions.map((transition) => transition.finished)).then(() => {
      if (!cancelled) setMounted(false);
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  return { dialogRef, shouldRender: mounted };
}
