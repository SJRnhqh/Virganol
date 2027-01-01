// apps/ui/src/features/bot/types/provider/contract/events.ts
import type { ProviderAppError_Serialize } from "@/features/shared/generated/bindings";
import type { ProviderId } from "../common";
import type { ProviderSecretMeta } from "./secret";
import type { ProviderRecord } from "./record";

// ---------------------------------------------------------------------------
// Provider Check Lifecycle — 生命周期事件推送相关类型
// ---------------------------------------------------------------------------

export type ProviderCheckTrigger = "startup" | "manual_refresh";

/** 对应 Rust ProviderCheckStartedPayload — 生命周期开始事件 */
export interface ProviderCheckStartedPayload {
  /** 本轮检查唯一标识，关联 started/status/completed 事件 */
  run_id: string;
  /** 本轮检查的触发来源 */
  trigger: ProviderCheckTrigger;
}

/** 对应 Rust ProviderCheckStatusPayload — 逐个 Provider 推送的状态事件 */
export interface ProviderStatusPayload {
  /** 本轮检查唯一标识，关联 started/status/completed 事件 */
  run_id: string;
  /** 当前状态所属的 Provider */
  provider: ProviderId;
  status: {
    config: ProviderRecord;
    key_meta: ProviderSecretMeta;
    connection:
      | { state: "connected"; available_models: string[] }
      | { state: "failed"; error: ProviderAppError_Serialize };
  };
}

/** 对应 Rust ProviderCheckCompletedPayload — 生命周期正常结束事件 */
export interface ProviderCheckCompletedPayload {
  /** 本轮检查唯一标识，关联 started/status/completed 事件 */
  run_id: string;
  /** 健康检查失败数量 */
  failed: number;
}

/** 对应 Rust ProviderCheckFailedPayload — 生命周期异常终止事件 */
export interface ProviderCheckFailedPayload {
  /** 本轮检查唯一标识，关联 started/status/failed 事件 */
  run_id: string;
  error: ProviderAppError_Serialize;
}

// ---------------------------------------------------------------------------
// Provider Check Lifecycle — 生命周期事件名类型
// ---------------------------------------------------------------------------

/** Provider 生命周期事件名（与 Rust 后端 emit 名称一一对应） */
export type ProviderCheckEvent =
  | "providers-check-lifecycle-started"
  | "provider-status"
  | "providers-check-lifecycle-completed"
  | "providers-check-lifecycle-failed";
