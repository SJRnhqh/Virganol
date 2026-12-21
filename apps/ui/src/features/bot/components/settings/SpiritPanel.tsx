// apps/ui/src/features/bot/components/settings/SpiritPanel.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { spiritPanelStyles } from "@/features/bot/styles";
import { LLMProviders } from "./provider";

/** Spirit settings panel.
 *
 * 萃灵设置面板。
 */
export const SpiritPanel = (): JSX.Element => {
  const { root } = spiritPanelStyles;

  return (
    <div {...props(root)}>
      <LLMProviders />
    </div>
  );
};
