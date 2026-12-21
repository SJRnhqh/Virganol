// apps/ui/src/features/bot/components/settings/provider/LLMProviders.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { llmProvidersStyles } from "@/features/bot/styles";
import { ProviderList, ProviderTitle } from "./content";

/** Spirit provider settings.
 *
 * 萃灵供应商设置。
 */
export const LLMProviders = (): JSX.Element => {
  const { root, list } = llmProvidersStyles;

  return ( // TBD
    <div {...props(root)}>
      <ProviderTitle />

      <div {...props(list)}>
        <ProviderList />
      </div>
    </div>
  );
};
