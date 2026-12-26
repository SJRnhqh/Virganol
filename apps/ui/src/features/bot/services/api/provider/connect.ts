// apps/ui/src/features/bot/services/api/provider/connect.ts
import {
  commands,
  type ProviderId,
} from "@/features/shared/generated/bindings";

/** Connects and saves a Provider.
 *
 * 连接并保存供应商配置。
 */
export function connectAndSaveProvider({
  providerId,
  key,
  url,
}: {
  providerId: ProviderId;
  key: string;
  url?: string;
}): ReturnType<typeof commands.connectAndSaveProvider> {
  return commands.connectAndSaveProvider({
    providerId,
    data: {
      key,
      ...(url && { url }),
    },
  });
}
