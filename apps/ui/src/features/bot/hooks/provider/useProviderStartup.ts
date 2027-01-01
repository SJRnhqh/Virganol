// apps/ui/src/features/bot/hooks/provider/useProviderStartup.ts
import { useEffect } from "react";

import { useProviderCheckStore } from "@/features/bot/store";
import {
  registerCheckListeners,
  triggerProviderStartupCheck,
} from "@/features/bot/services";

/** Registers Provider lifecycle listeners before triggering the startup check.
 *
 * 先注册供应商生命周期监听器，再触发启动检查。
 */
export const useProviderStartup = (): void => { // TBD: features
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | null = null;

    const bootstrap = async () => {
      try {
        cleanup = await registerCheckListeners();
      } catch (error) {
        console.error("[React] registerCheckListeners failed:", error);
        useProviderCheckStore
          .getState()
          .setFailed(
            "startup_listener_failed",
            error instanceof Error ? error.message : String(error),
          );
        return;
      }

      // 注册期间若已卸载，立即清理监听器。
      if (disposed) {
        cleanup!();
        return;
      }

      try {
        const result = await triggerProviderStartupCheck();
        if (result.status === "error") {
          throw new Error("Failed to trigger provider startup check", { cause: result.error });
        }
      } catch (error) {
        console.error("[React] triggerProviderStartupCheck failed:", error);
        // 防止后续事件覆盖启动失败状态。
        cleanup();
        useProviderCheckStore
          .getState()
          .setFailed(
            "startup_trigger_failed",
            error instanceof Error ? error.message : String(error),
          );
      }
    };

    bootstrap().catch((error) => {
      console.error("[React] bootstrap unexpected error:", error);
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
};
