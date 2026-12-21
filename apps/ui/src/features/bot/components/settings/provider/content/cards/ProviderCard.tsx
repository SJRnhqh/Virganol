// apps/ui/src/features/bot/components/settings/provider/content/cards/ProviderCard.tsx
import { type JSX, useState } from "react";

import { cn } from "@/features/shared/lib";
import type { ProviderCardProps } from "@/features/bot/types";
import { BaseExpandableMenu } from "@/features/shared";
import { ProviderCardHeader } from "./ProviderCardHeader";
import { ProviderCardBody } from "./ProviderCardBody";

/** Provider card.
 *
 * 供应商卡片。
 */
export const ProviderCard = ({
  cardState,
  provider,
  form,
  errorMessage,
  connection,
}: ProviderCardProps): JSX.Element => {
  const [open, setOpen] = useState(false);

  return (
    <BaseExpandableMenu
      open={open}
      onOpenChange={setOpen}
      collapseStrategy="grid"
      className={cn(
        // 基础布局
        "w-full transition-all duration-300",
        // 展开/收起状态
        open
          ? "bg-settings-panel-fg/5 shadow-sm"
          : "bg-transparent hover:bg-settings-panel-fg/5",
      )}
      headerClassName={cn(
        // 布局与交互
        "w-full flex items-center justify-between px-5 py-2",
        "group outline-none cursor-pointer select-none leading-none",
      )}
      chevronClassName={cn(
        // 图标样式
        "w-3.5 h-3.5 text-settings-panel-fg/40",
        "transition-transform duration-300 ease-[cubic-bezier(0.87,0,0.13,1)]",
        // 展开时旋转
        open && "rotate-180 text-settings-panel-fg/80",
      )}
      contentOuterClassName={cn(
        // 网格动画容器
        "grid transition-all duration-300 ease-[cubic-bezier(0.87,0,0.13,1)]",
        // 展开/收起动画
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
      contentInnerClassName="overflow-hidden px-5"
      title={
        <ProviderCardHeader
          cardState={cardState}
          provider={provider}
          open={open}
        />
      }
    >
      <ProviderCardBody
        cardState={cardState}
        provider={provider}
        form={form}
        errorMessage={errorMessage}
        connection={connection}
      />
    </BaseExpandableMenu>
  );
};
