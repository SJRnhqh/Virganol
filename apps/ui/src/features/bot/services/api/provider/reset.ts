// apps/ui/src/features/bot/services/api/provider/reset.ts
import {
  commands,
  type ProviderId,
} from "@/features/shared/generated/bindings";

/** Resets Provider configuration.
 *
 * 重置供应商配置。
 */
export function resetProvider(
  providerId: ProviderId,
): ReturnType<typeof commands.resetProvider> {
  return commands.resetProvider({ providerId });
}
