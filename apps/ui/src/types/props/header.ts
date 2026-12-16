// apps/ui/src/types/props/header.ts
import type { WindowState } from "../state";

/** Window control props of the application.
 *
 * 应用的窗口控制按钮组属性。
 */
export type WindowControlsProps = Pick<WindowState, "isMaximized">;
