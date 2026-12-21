// apps/ui/src/hooks/useWindowState.ts
import { useCallback, useEffect, useState } from "react";

import type { WindowState } from "@/types";
import { isWindowFullscreen, isWindowMaximized, onWindowResized } from "@/lib";

/** Tracks window state.
 *
 * 跟踪窗口状态。
 */
export function useWindowState(): WindowState {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const updateState = useCallback(async () => {
    const [max, full] = await Promise.all([isWindowMaximized(), isWindowFullscreen()]);
    if (max !== undefined) setIsMaximized(max);
    if (full !== undefined) setIsFullscreen(full);
    // TBD: 后续接入统一错误模型，按错误类型归因窗口操作失败。
  }, []);

  useEffect(() => {
    const unlistenPromise = onWindowResized(() => void updateState());
    void unlistenPromise.then(updateState);

    return () => {
      void unlistenPromise.then((unlisten) => unlisten?.());
    };
  }, [updateState]);

  return { isMaximized, isFullscreen };
}
