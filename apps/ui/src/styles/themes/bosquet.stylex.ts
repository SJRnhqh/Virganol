// apps/ui/src/styles/themes/bosquet.stylex.ts
import { unstable_defineVarsNested } from "@stylexjs/stylex";

import { pine } from "../palettes/pine.stylex";
import { vine } from "../palettes/vine.stylex";

/** Bosquet theme.
 *
 * Bosquet 主题。
 */
export const bosquet = unstable_defineVarsNested({
  light: {
    tonic: vine.songshuanglv,
    dominant: vine.danmifen,
    supertonic: vine.liroubai,
    subdominant: vine.ailv,
    mediant: vine.piaoxiang,
    submediant: vine.bangroubai,
    melody: vine.qinghui,
    harmony: vine.white, // Placeholder for future connection lines.
    bass: vine.xiayunhui,
    pad: vine.danlvhui,
    barline: vine.shase,
    prelude: vine.danhuilv,
    interlude: vine.shuilv,
    coda: vine.xiangyehong,
    pastorale: vine.guipidanzong,
    pizzicato: vine.ruanmuhuang,
  },
  dark: {
    tonic: pine.songlv,
    dominant: pine.hehui,
    supertonic: pine.xingzihui,
    subdominant: pine.white, // Placeholder for future dark-theme color.
    mediant: pine.white, // Placeholder for future dark-theme color.
    submediant: pine.white, // Placeholder for future dark-theme color.
    melody: pine.xuebai,
    harmony: pine.white, // Placeholder for future connection lines.
    bass: pine.xingzihui,
    pad: pine.wasonglv,
    barline: pine.white, // Placeholder for future dark-theme color.
    prelude: pine.caohuilv,
    interlude: pine.helv,
    coda: pine.shuangyehong,
    pastorale: pine.white, // Placeholder for future dark-theme color.
    pizzicato: pine.white, // Placeholder for future dark-theme color.
  },
});
