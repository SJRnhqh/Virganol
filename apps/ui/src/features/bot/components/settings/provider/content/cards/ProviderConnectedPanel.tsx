// apps/ui/src/features/bot/components/settings/provider/content/cards/ProviderConnectedPanel.tsx
import type { JSX } from "react";
import { Link, Zap, Key } from "lucide-react";

import type { ProviderId } from "@/features/shared";
import { cn } from "@/features/shared/lib";
import type { ProviderConnectedPanelProps } from "@/features/bot/types";
import {
  useProviderModels,
  useProviderReset,
  useUpdateEnabledModels,
} from "@/features/bot/hooks";
import { ProviderModelToggleButton } from "./ProviderModelToggleButton";
import { ProviderResetButton } from "./ProviderResetButton";

export const ProviderConnectedPanel = ({
  provider,
  connectionInfo,
}: ProviderConnectedPanelProps): JSX.Element => {
  const { modelItems, allSelected } = useProviderModels(provider.id);
  const { toggleSingle, toggleAll } = useUpdateEnabledModels(
    provider.id as ProviderId,
  );
  const reset = useProviderReset(provider.id as ProviderId);

  return (
    <div className="pb-2 pl-1 pt-0">
      {/* ── 模型列表区域 ────────────────────────── */}
      <div
        className={cn(
          // 容器样式
          "rounded-lg border border-dashed overflow-hidden",
          // 边框颜色
          "border-settings-panel-fg/30",
        )}
      >
        {/* 顶部：连接信息 + 全选操作 */}
        <div
          className={cn(
            // 布局
            "flex items-center justify-between gap-3",
            // 间距
            "px-3 py-2",
            // 底部分隔线
            "border-b border-dashed border-settings-panel-fg/20",
            // 背景色（区分于列表区域）
            "bg-settings-panel-fg/5",
          )}
        >
          {/* 左侧：连接信息（图标 + 文本） */}
          <div className="flex items-center gap-2 text-xs text-settings-panel-fg/70">
            {connectionInfo.apiURL ? (
              <>
                <Link className="w-3.5 h-3.5 text-settings-panel-fg/50" />
                <span className="font-mono text-settings-panel-fg">
                  {connectionInfo.apiURL}
                </span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 text-settings-panel-fg/50" />
                <span className="text-settings-panel-fg/60">Active</span>
              </>
            )}
          </div>

          {/* 右侧：全选操作 */}
          <ProviderModelToggleButton
            checked={allSelected}
            role="checkbox"
            onClick={toggleAll}
          />
        </div>

        {/* 模型列表内容 */}
        {/* TODO(post-0.0.1): 添加键盘导航支持
         * - 给每个模型项添加 tabIndex={0} 使其可聚焦
         * - 添加 onKeyDown 处理 Enter/Space 键切换模型
         * - 添加 role="checkbox" 和 aria-checked 属性
         * - 添加焦点样式（focus ring）
         * 当前 0.0.1 版本仅支持鼠标操作，后续版本完善可访问性支持
         */}
        <div className="divide-y divide-dashed divide-settings-panel-fg/15">
          {modelItems.map(({ name, checked }) => {
            return (
              <div
                key={name}
                className={cn(
                  // 布局
                  "grid grid-cols-[auto_1fr] items-center gap-3",
                  // 间距
                  "px-3 py-2",
                  // 文本样式
                  "text-xs text-settings-panel-fg/70",
                )}
              >
                {/* 左侧：加减符号 */}
                <ProviderModelToggleButton
                  checked={checked}
                  role="switch"
                  onClick={() => toggleSingle(name)}
                />

                {/* 右侧：模型名称 */}
                <span className="font-mono text-settings-panel-fg/80">
                  {name}
                </span>
              </div>
            );
          })}
        </div>

        {/* ── 配置管理区域 ────────────────────────── */}
        <div
          className={cn(
            // 布局
            "flex items-center justify-between gap-3",
            // 间距
            "px-3 py-2",
            // 顶部分隔线（区分模型列表）
            "border-t border-dashed border-settings-panel-fg/20",
            // 背景色（与顶部连接信息区域呼应）
            "bg-settings-panel-fg/5",
          )}
        >
          {/* 左侧：配置信息占位（未来显示密钥来源等） */}
          <div className="flex items-center gap-2 text-xs text-settings-panel-fg/50">
            <Key className="w-3.5 h-3.5" />
            <span>Key source</span>
          </div>

          {/* 右侧：Reset 操作 */}
          <ProviderResetButton onClick={reset} />
        </div>
      </div>
    </div>
  );
};
