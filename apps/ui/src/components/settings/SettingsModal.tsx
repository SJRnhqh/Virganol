// apps/ui/src/components/settings/SettingsModal.tsx
import { props } from "@stylexjs/stylex";
import { type JSX, type SyntheticEvent, useLayoutEffect, useRef, useState } from "react";

import { withCurrentTarget } from "@/lib";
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

  const { shouldRender, dialogRef } = useAnimatedPresence(isOpen);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>): void => {
    event.preventDefault();
    close();
  };

  const handleDismiss = withCurrentTarget(close);

  const { root, closing } = settingsModalStyles;

  return shouldRender ? (
    <dialog
      {...props(root, !isOpen && closing)}
      onCancel={handleCancel}
      onClick={handleDismiss}
      ref={dialogRef}
    >
      <SettingsNavigationPane />
      <PanelBoard />
    </dialog>
  ) : null;
}

/** Coordinates animated presence.
 *
 * 协调动画挂载。
 */
function useAnimatedPresence(isOpen: boolean) { // TBD: Private
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(isOpen);

  if (isOpen && !mounted) setMounted(true);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        dialog.focus({ preventScroll: true });
      }
      return;
    }

    // Ignore animations inside the active settings panel.
    const transitions = dialog
      .getAnimations()
      .filter((animation) => animation instanceof CSSTransition);

    let cancelled = false;
    void Promise.allSettled(transitions.map((transition) => transition.finished)).then(() => {
      if (cancelled) return;
      dialog.close();
      setMounted(false);
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  return { shouldRender: mounted, dialogRef };
}
