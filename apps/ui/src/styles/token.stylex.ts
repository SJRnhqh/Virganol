// apps/ui/src/styles/token.stylex.ts
import { defineVars } from "@stylexjs/stylex";

import { bosquet } from "./themes/bosquet.stylex";

/** Semantic color tokens of the application.
 *
 * 应用的语义颜色令牌。
 */
export const colorTokens = defineVars({
  bg: bosquet.light.dominant,
  developingBarrel: bosquet.light.pastorale,
  developingBubble: bosquet.light.pizzicato,
  dockBg: bosquet.light.tonic,
  dockBgActive: bosquet.light.dominant,
  dockBgHover: bosquet.light.mediant,
  dockIcon: bosquet.light.subdominant,
  dockIconActive: bosquet.light.melody,
  dockIconHover: bosquet.light.dominant,
  fg: bosquet.light.melody,
  headerBg: bosquet.light.tonic,
  headerIcon: bosquet.light.bass,
  headerIconHover: bosquet.light.melody,
  headerIconHoverBg: bosquet.light.pad,
  settingsPaneBg: bosquet.light.tonic,
  settingsPaneFg: bosquet.light.supertonic,
  settingsTabFg: bosquet.light.subdominant,
  settingsTabBgActive: bosquet.light.supertonic,
  settingsTabBgHover: bosquet.light.mediant,
  windowMinimizeBgHover: bosquet.light.prelude,
  windowToggleMaximizeBgHover: bosquet.light.interlude,
  windowCloseBgHover: bosquet.light.coda,
});
