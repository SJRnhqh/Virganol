// apps/ui/src/features/bot/services/api/provider/connect.ts
import type {
  ConnectAndSaveProviderPayload,
  ConnectAndSaveProviderResponse,
} from "@/features/bot/types";
import { withErrorHandling } from "./crud";

/** 接入新 Provider：健康检查 + 成功则持久化 */
export const connectAndSaveProvider = withErrorHandling<
  ConnectAndSaveProviderPayload,
  ConnectAndSaveProviderResponse
>(
  "connect_and_save_provider",
  (input) => ({
    payload: {
      providerId: input.providerId,
      key: input.key,
      ...(input.url && { url: input.url }),
    },
  }),
  (input) => `connect_and_save ${input.providerId}`,
  (error) => ({
    success: false,
    availableModels: [],
    enabledModels: [],
    error,
  }),
);
