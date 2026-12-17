// apps/ui/src/constants/settings.ts
import type { SettingsTab } from "@/types";
import { MODULE_IDS } from "./modules";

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
  ...MODULE_IDS,
] as const satisfies readonly SettingsTab[];

// Settings UI 的静态配置：侧边栏条目与面板类型映射
// 定义面板类型
export type PanelType = "general" | "spirit" | "comingSoon";

// 设置菜单项结构（用于渲染 SettingsNavigationPane）
interface SettingsTabConfig {
  id: SettingsTab;
  // 面板类型：决定渲染哪个面板组件
  panelType: PanelType;
  // 面板显示名称（用于 ComingSoonPanel）
  panelDisplayName?: string;
}

// 1. 静态的通用设置项（固定存在）
const STATIC_TABS: SettingsTabConfig[] = [
  {
    id: "general",
    panelType: "general",
    panelDisplayName: "General Settings",
  },
];

// 2. 动态生成模块设置项（与左侧导航保持一致）
// 从 MODULE_IDS 中提取信息，自动生成 Spirit, Script, Comb 等设置入口
const MODULE_TABS: SettingsTabConfig[] = MODULE_IDS.map((id) => ({
  id,
  // 根据 ID 决定面板类型
  panelType: id === "spirit" ? "spirit" : "comingSoon",
  // ComingSoon 面板的显示名称
  panelDisplayName: id,
}));

// 3. 合并导出（侧边栏渲染数据源）
export const SETTINGS_TAB_CONFIGS: SettingsTabConfig[] = [
  ...STATIC_TABS,
  ...MODULE_TABS,
];
