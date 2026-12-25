// apps/ui/src/features/bot/services/api/provider/update.ts
import {
  commands,
  type ProviderId,
} from "@/features/shared/generated/bindings";

/** Updates enabled models for a Provider.
 *
 * 更新供应商的启用模型。
 */
export function updateEnabledModels({
  providerId,
  enabledModels,
}: {
  providerId: ProviderId;
  enabledModels: string[];
}): ReturnType<typeof commands.updateEnabledModels> {
  return commands.updateEnabledModels({
    providerId,
    data: { enabledModels },
  });
}
