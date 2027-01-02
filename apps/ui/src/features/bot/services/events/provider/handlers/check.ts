// apps/ui/src/features/bot/services/events/provider/handlers/check.ts
import type {
  ProviderStatusPayload,
  ProviderCheckFailedPayload,
  ProviderCheckStartedPayload,
  ProviderCheckCompletedPayload,
} from "@/features/bot/types";
import { adaptProviderStatusToBatchUpdates } from "./adapters";
import {
  dispatchChecking,
  dispatchDone,
  dispatchDegraded,
  dispatchFailed,
  dispatchReset,
  dispatchProviderBatch,
  dispatchProviderIssue,
} from "./dispatchers";
import {
  disposeCheckPhaseScheduler,
  scheduleCheckStarted,
  scheduleCheckCompleted,
  scheduleCheckFailed,
} from "./schedulers";
import {
  isActiveProviderId,
  isCardBusyForLifecycle,
  resolveRunDisposition,
} from "./validators";

/** 统一释放 handler 内部调度资源，供 listen 在会话 teardown 时调用。 */
export function disposeProviderCheckHandlers(): void {
  disposeCheckPhaseScheduler();
}

/** 生命周期开始：validate → schedule，进入 checking 阶段 */
// 不做 resolveRunDisposition 校验：此 handler 本身建立 current run，无前序 run_id 可比对。
export function handleStarted(payload: ProviderCheckStartedPayload): void {
  scheduleCheckStarted(payload.run_id, () =>
    dispatchChecking(payload.run_id, payload.trigger),
  );
}

const warnIgnoredRun = (
  event: "provider-status" | "completed" | "failed",
  disposition: "orphan" | "stale",
  runId: string,
) => {
  // TODO: 当前日志尚未统一管理，先以内聚在 handler 层的局部辅助函数承接；
  // 后续若建设统一日志/错误上报入口，再评估迁移到同层 logging 模块。
  console.warn(`[React] ${disposition} ${event} ignored: run=${runId}`);
};

/** 单个 Provider 状态推送：validate → adapt → dispatch 批量更新 */
export function handleProviderStatus(payload: ProviderStatusPayload): void {
  const disposition = resolveRunDisposition(payload.run_id);
  if (disposition !== "current") {
    warnIgnoredRun("provider-status", disposition, payload.run_id);
    return;
  }

  const { provider, status } = payload;

  if (!isActiveProviderId(provider)) {
    console.warn(`[React] inactive runtime provider ignored: ${provider}`);
    return;
  }

  // 卡片由用户主动 connect 占用（PENDING）时，不让 lifecycle 事件抢占其 cardState，
  // 避免视觉闪烁；connect 流程自己会在结束时写回最终状态。
  if (isCardBusyForLifecycle(provider)) {
    return;
  }

  dispatchProviderBatch(provider, adaptProviderStatusToBatchUpdates(status));
}

/** 生命周期正常结束：validate → 按失败数量 schedule done / degraded → idle */
export function handleCompleted(payload: ProviderCheckCompletedPayload): void {
  const disposition = resolveRunDisposition(payload.run_id);
  if (disposition !== "current") {
    warnIgnoredRun("completed", disposition, payload.run_id);
    return;
  }

  const phase = payload.failed > 0 ? "degraded" : "done";
  const onTerminal = phase === "degraded" ? dispatchDegraded : dispatchDone;

  if (phase === "degraded") {
    console.warn(
      `[React] ${payload.failed} provider check(s) failed during lifecycle check`,
    );
  }

  scheduleCheckCompleted(payload.run_id, phase, onTerminal, dispatchReset);
}

/** 生命周期异常终止：validate → schedule failed → idle，per-provider issue 下沉 */
export function handleFailed(payload: ProviderCheckFailedPayload): void {
  const disposition = resolveRunDisposition(payload.run_id);
  if (disposition === "stale") {
    warnIgnoredRun("failed", disposition, payload.run_id);
    return;
  }

  const { error } = payload;
  scheduleCheckFailed(
    payload.run_id,
    () => dispatchFailed(error.code, error.message, payload.run_id),
    dispatchReset,
  );

  for (const issue of [...(error.details.suppressedErrors ?? []), error]) {
    const { providerId } = issue.details;
    if (providerId && isActiveProviderId(providerId)) {
      dispatchProviderIssue(providerId, issue.message);
    }
  }

  if (disposition === "orphan") {
    console.warn(
      `[React] check failed (orphan): run=${payload.run_id}, code=${error.code}, message=${error.message}`,
    );
  } else {
    console.error(
      `[React] check failed: run=${payload.run_id}, code=${error.code}, message=${error.message}`,
    );
  }
}
