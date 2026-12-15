// apps/ui/src/constants/modules.ts
import type { ModuleId } from "@/types";

/** Module identifier constants.
 *
 * 模块标识常量。
 */
export const MODULE_IDS = [
  "manor",
  "spirit",
  "script",
  "comb",
  "mead",
  "cellar",
  "apiary",
  "bar",
] as const satisfies readonly ModuleId[];
