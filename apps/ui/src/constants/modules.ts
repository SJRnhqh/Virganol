// apps/ui/src/constants/modules.ts
import type { ModuleId } from "@/types";

/** Workbench module identifier constants.
 *
 * 工作台模块标识常量。
 */
export const MODULE_IDS = [
  "spirit",
  "script",
  "comb",
  "mead",
  "cellar",
  "apiary",
  "bar",
] as const satisfies readonly ModuleId[];
