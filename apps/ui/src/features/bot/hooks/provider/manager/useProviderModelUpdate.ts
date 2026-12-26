// apps/ui/src/features/bot/hooks/provider/manager/useProviderModelUpdate.ts
import { useCallback, useRef } from "react";

import type { ProviderId } from "@/features/shared";
import { useProviderCollectionStore } from "@/features/bot/store";
import { updateEnabledModels } from "@/features/bot/services";

const toEnabledList = (enabledMap: Record<string, boolean>) => // TBD: features
  Object.entries(enabledMap)
    .filter(([, enabled]) => enabled)
    .map(([model]) => model);

/** Updates enabled models for a Provider.
 *
 * 执行更新供应商启用模型操作。
 */
export const useProviderModelUpdate = (
  providerId: ProviderId, // TBD: features/logic
): {
  toggleSingle: (model: string) => Promise<void>;
  toggleAll: () => Promise<void>;
} => { // TBD: features
  // 并发防护：同一时刻只允许一个模型操作在飞行中
  const pendingRef = useRef(false);

  // 单个模型 toggle（乐观更新 + 失败回滚）
  const toggleSingle = useCallback(
    async (model: string) => {
      if (pendingRef.current) return;
      pendingRef.current = true;

      // 记录回滚值（在 try 外部，确保 catch 可访问）
      let previous: boolean | undefined;

      try {
        // getState() 绕过订阅拿最新快照，避免闭包过期
        const store = useProviderCollectionStore.getState();
        const current = store.byId[providerId].models;

        // 计算 toggle 后的状态（信任后端数据，undefined 视为 false）
        previous = current.enabled[model] ?? false;

        // 构造更新后的完整 enabled map，用于传给后端
        const nextEnabled = { ...current.enabled, [model]: !previous };

        // 乐观更新
        store.setModelEnabled(providerId, model, !previous);

        // 调用后端 API
        const response = await updateEnabledModels({
          providerId,
          enabledModels: toEnabledList(nextEnabled),
        });

        // 失败回滚
        if (response.status === "error") {
          useProviderCollectionStore
            .getState()
            .setModelEnabled(providerId, model, previous);
          console.error(
            `[React] rollback single model: ${providerId}/${model}`,
            response.error.message,
          );
        }
      } catch (error) {
        // 异常回滚（网络错误、超时等）
        if (previous !== undefined) {
          useProviderCollectionStore
            .getState()
            .setModelEnabled(providerId, model, previous);
        }
        console.error(
          `[React] exception during toggle single model: ${providerId}/${model}`,
          error,
        );
      } finally {
        pendingRef.current = false;
      }
    },
    [providerId],
  );

  // 全部模型 toggle（乐观更新 + 失败回滚）
  const toggleAll = useCallback(async () => {
    if (pendingRef.current) return;
    pendingRef.current = true;

    // 记录回滚值（在 try 外部，确保 catch 可访问）
    let previousMap: Record<string, boolean> | undefined;

    try {
      const store = useProviderCollectionStore.getState();
      const current = store.byId[providerId].models;

      // 记录回滚值
      previousMap = { ...current.enabled };

      // 计算 toggle 后的状态（全选 → 全不选，未全选 → 全选）
      // 信任后端数据，undefined 视为 false
      const allSelected = current.available.every(
        (model) => current.enabled[model] ?? false,
      );
      const allEnabled = !allSelected;

      // 乐观更新
      store.setAllModelsEnabled(providerId, allEnabled);

      // 调用后端 API
      const enabledList = allEnabled ? [...current.available] : [];
      const response = await updateEnabledModels({
        providerId,
        enabledModels: enabledList,
      });

      // 失败回滚
      if (response.status === "error") {
        useProviderCollectionStore
          .getState()
          .setEnabledMap(providerId, previousMap);
        console.error(
          `[React] rollback all models: ${providerId}`,
          response.error.message,
        );
      }
    } catch (error) {
      // 异常回滚（网络错误、超时等）
      if (previousMap !== undefined) {
        useProviderCollectionStore
          .getState()
          .setEnabledMap(providerId, previousMap);
      }
      console.error(
        `[React] exception during toggle all models: ${providerId}`,
        error,
      );
    } finally {
      pendingRef.current = false;
    }
  }, [providerId]);

  return {
    toggleSingle,
    toggleAll,
  };
};
