// apps/ui/src/features/bot/hooks/provider/manager/useProviderConnect.ts
import { useCallback } from "react";

import type { ProviderFormData } from "@/features/bot/types";
import type { ProviderId } from "@/features/shared";
import { PROVIDER_CARD_STATES } from "@/features/bot/constants";
import { useProviderCollectionStore } from "@/features/bot/store";
import { connectAndSaveProvider } from "@/features/bot/services";

/** Connects and saves a Provider.
 *
 * 执行连接并保存供应商配置操作。
 */

export const useProviderConnect = (
  providerId: ProviderId, // TBD: features/logic
): ((formData: ProviderFormData) => Promise<void>) => { // TBD: features
  return useCallback(
    async (formData: ProviderFormData) => {
      const store = useProviderCollectionStore.getState();

      // Guard：如果已有请求在执行中，直接返回（store 层 provider 级别锁）
      if (store.byId[providerId].isPending) return;

      try {
        // 1. 设置为 pending 状态并加锁
        store.updateProviderBatch(providerId, {
          cardState: PROVIDER_CARD_STATES.PENDING,
          isPending: true,
        });

        // 2. 调用后端 API
        const response = await connectAndSaveProvider({
          providerId,
          key: formData.apiKey ?? "",
          url: formData.apiURL,
        });

        // 3. 根据结果批量更新状态
        if (response.status === "ok") {
          const { availableModels, enabledModels } = response.data.data ?? {
            availableModels: [],
            enabledModels: [],
          };

          store.updateProviderBatch(providerId, {
            form: { apiKey: "" },
            cardState: PROVIDER_CARD_STATES.CONNECTED,
            models: {
              available: availableModels,
              enabled: Object.fromEntries(
                availableModels.map((model) => [
                  model,
                  enabledModels.includes(model),
                ]),
              ),
            },
            isPending: false,
          });
        } else {
          store.updateProviderBatch(providerId, {
            cardState: PROVIDER_CARD_STATES.FAILED,
            errorMessage: response.error.message,
            isPending: false,
          });
        }
      } catch (error) {
        // 4. 异常处理：确保解锁
        store.updateProviderBatch(providerId, {
          cardState: PROVIDER_CARD_STATES.FAILED,
          errorMessage:
            error instanceof Error ? error.message : "Unknown error",
          isPending: false,
        });
      }
    },
    [providerId],
  );
};
