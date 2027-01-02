// apps/ui/src/features/bot/styles/token.stylex.ts
import { defineVars } from "@stylexjs/stylex";

import { bosquet } from "@/styles/themes/bosquet.stylex";

/** Semantic color tokens of the Spirit module.
 *
 * 萃灵模块的语义颜色令牌。
 */
export const botColorTokens = defineVars({
  panelBg: bosquet.light.submediant,
  panelBorder: bosquet.light.barline,
});
