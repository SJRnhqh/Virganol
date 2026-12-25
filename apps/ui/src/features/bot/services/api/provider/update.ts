// apps/ui/src/features/bot/services/api/provider/update.ts
import type {
  UpdateEnabledModelsPayload,
  UpdateEnabledModelsResponse,
} from "@/features/bot/types";
import { withErrorHandling } from "./crud";

/** 更新某个 Provider 的 enabled_models */
export const updateEnabledModels = withErrorHandling<
  UpdateEnabledModelsPayload,
  UpdateEnabledModelsResponse
>(
  "update_enabled_models",
  (input) => ({
    payload: {
      providerId: input.providerId,
      enabledModels: input.enabledModels,
    },
  }),
  (input) => `update_enabled_models ${input.providerId}`,
  (error) => ({ success: false, error }),
);
