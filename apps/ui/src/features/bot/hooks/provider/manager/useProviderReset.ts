// apps/ui/src/features/bot/hooks/provider/manager/useProviderReset.ts
import { useCallback } from "react";

import type { ProviderId } from "@/features/shared";
import {
  PROVIDER_CARD_STATES,
  PROVIDER_INITIAL_FORMS,
} from "@/features/bot/constants";
import { useProviderCollectionStore } from "@/features/bot/store";
import { resetProvider } from "@/features/bot/services";

/** Resets Provider configuration.
 *
 * 执行重置供应商配置操作。
 */
export const useProviderReset = (
  providerId: ProviderId, // TBD: features/logic
): (() => Promise<void>) => {
  const updateProviderBatch = useProviderCollectionStore( // TBD: features
    (state) => state.updateProviderBatch,
  );

  return useCallback(async () => {
    const result = await resetProvider(providerId);
    if (result.status === "ok") {
      updateProviderBatch(providerId, { // TBD: features
        form: PROVIDER_INITIAL_FORMS[providerId],
        cardState: PROVIDER_CARD_STATES.UNSET,
        models: { available: [], enabled: {} },
        errorMessage: null,
      });
    } else {
      updateProviderBatch(providerId, { // TBD: features
        cardState: PROVIDER_CARD_STATES.FAILED,
        errorMessage: result.error.message,
      });
    }
  }, [providerId, updateProviderBatch]);
};
