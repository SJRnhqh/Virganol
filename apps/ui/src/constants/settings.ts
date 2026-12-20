// apps/ui/src/constants/settings.ts
import type { SettingsTab } from "@/types";

/** Default settings tab.
 *
 * 默认设置页签。
 */
export const DEFAULT_SETTINGS_TAB: SettingsTab = "general";

/** Settings tab identifier constants.
 *
 * 设置页签标识常量。
 */
export const SETTINGS_TABS = [
  "general",
  "spirit",
] as const satisfies readonly SettingsTab[];

// Settings UI 的静态配置：侧边栏条目与面板类型映射
// 定义面板类型
export type PanelType = "general" | "spirit";

// 设置菜单项结构（用于渲染 SettingsNavigationPane）
interface SettingsTabConfig {
  id: SettingsTab;
  // 面板类型：决定渲染哪个面板组件
  panelType: PanelType;
}

// 1. 静态的通用设置项（固定存在）
const STATIC_TABS: SettingsTabConfig[] = [
  {
    id: "general",
    panelType: "general",
  },
];

// 2. 模块设置项（只包含已实现面板）
const MODULE_TABS: SettingsTabConfig[] = [
  {
    id: "spirit",
    panelType: "spirit",
  },
];

// 3. 合并导出（侧边栏渲染数据源）
export const SETTINGS_TAB_CONFIGS: SettingsTabConfig[] = [
  ...STATIC_TABS,
  ...MODULE_TABS,
];
