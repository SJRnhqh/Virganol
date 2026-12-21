// apps/ui/src/features/bot/components/settings/provider/LLMProviders.tsx
import type { JSX } from "react";

// 内部引用
import { ProviderList, ProviderTitle } from "./content";

export const LLMProviders = (): JSX.Element => {
  return (
    <div className="w-full p-1 max-w-3xl mx-auto text-settings-panel-fg">
      <ProviderTitle />

      <div className="border border-settings-panel-border/20 rounded-lg bg-settings-panel-inner-bg shadow-sm overflow-hidden divide-y divide-settings-panel-border/30">
        <ProviderList />
      </div>
    </div>
  );
};
