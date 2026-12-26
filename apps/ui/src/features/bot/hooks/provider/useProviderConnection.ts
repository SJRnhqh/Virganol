// apps/ui/src/features/bot/hooks/provider/useProviderConnection.ts
import { useCallback } from "react";

import type {
  ProviderFormData,
  WithProviderConnection,
} from "@/features/bot/types";
import type { ProviderId } from "@/features/shared";
import { useProviderCollectionStore } from "@/features/bot/store";
import { useProviderConnect } from "./manager";

export const useProviderConnection = ( // TBD: features
  providerId: ProviderId,
): WithProviderConnection => {
  // 连接操作（调用 manager 层）
  const handleConnect = useProviderConnect(providerId);

  // 重试操作（清空错误 + 重新连接）
  const handleRetry = useCallback(
    async (formData: ProviderFormData) => {
      useProviderCollectionStore.getState().clearProviderError(providerId);
      await handleConnect(formData);
    },
    [providerId, handleConnect],
  );

  return {
    onConnect: handleConnect,
    onRetry: handleRetry,
  };
};
