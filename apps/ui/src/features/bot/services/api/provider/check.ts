// apps/ui/src/features/bot/services/api/provider/check.ts
import { commands } from "@/features/shared";

/** Triggers Provider checks on startup.
 *
 * 启动时触发供应商检查。
 */
export function triggerProviderStartupCheck(): ReturnType<
  typeof commands.triggerProviderStartupCheck
> {
  return commands.triggerProviderStartupCheck();
}

/** Triggers Provider checks manually.
 *
 * 手动触发供应商检查。
 */
export function triggerProviderManualRefresh(): ReturnType<
  typeof commands.triggerProviderManualRefresh
> {
  return commands.triggerProviderManualRefresh();
}
