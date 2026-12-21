// apps/ui/src/features/bot/services/events/provider/handlers/dispatchers/checkPhase.ts
// 内部引用
import type {
  ProviderCheckTrigger,
  ProviderBatchUpdates,
} from "@/features/bot/types";
import { PROVIDER_CARD_STATES } from "@/features/bot/constants";
import {
  useProviderCheckStore,
  useProviderCollectionStore,
} from "@/features/bot/store";
import type { ActiveProviderId } from "../validators/activeProviderGuard";

export const dispatchChecking = (
  runId: string,
  trigger: ProviderCheckTrigger,
): void => {
  useProviderCheckStore.getState().setChecking(runId, trigger);
};

export const dispatchProviderBatch = (
  provider: ActiveProviderId,
  updates: ProviderBatchUpdates,
): void => {
  useProviderCollectionStore.getState().updateProviderBatch(provider, updates);
};

export const dispatchDone = (): void => {
  useProviderCheckStore.getState().setDone();
};

export const dispatchDegraded = (): void => {
  useProviderCheckStore.getState().setDegraded();
};

export const dispatchFailed = (
  code: string,
  message: string,
  runId?: string,
): void => {
  useProviderCheckStore.getState().setFailed(code, message, runId);
};

export const dispatchReset = (): void => {
  useProviderCheckStore.getState().reset();
};

export const dispatchProviderIssue = (
  provider: ActiveProviderId,
  message: string,
): void => {
  useProviderCollectionStore.getState().updateProviderBatch(provider, {
    cardState: PROVIDER_CARD_STATES.FAILED,
    errorMessage: message,
  });
};
