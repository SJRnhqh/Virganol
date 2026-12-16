// apps/ui/src/lib/platform/window.ts
import { isTauri } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";

import type { WindowOperation } from "@/types";

/** Checks whether the current window is maximized.
 *
 * 查询当前窗口是否最大化。
 */
export function isWindowMaximized(): Promise<boolean | undefined> {
  // TBD: 后续接入统一错误模型，按错误类型归因窗口操作失败。
  return withWindowGuard("isMaximized", () => getCurrentWindow().isMaximized());
}

/** Checks whether the current window is fullscreen.
 *
 * 查询当前窗口是否全屏。
 */
export function isWindowFullscreen(): Promise<boolean | undefined> {
  // TBD: 后续接入统一错误模型，按错误类型归因窗口操作失败。
  return withWindowGuard("isFullscreen", () => getCurrentWindow().isFullscreen());
}

/** Listens for window resizes.
 *
 * 监听窗口尺寸变化。
 */
export async function onWindowResized(listener: () => void): Promise<(() => void) | undefined> {
  const unlisten = await withWindowGuard("onResized", () => getCurrentWindow().onResized(listener));
  if (!unlisten) return; // TBD: 后续接入统一错误模型，按错误类型归因窗口操作失败。

  return () => {
    void withWindowGuard("unlisten onResized", unlisten);
  };
}

/** Minimizes the current window.
 *
 * 最小化当前窗口。
 */
export function minimizeWindow(): Promise<void> {
  return withWindowGuard("minimize", () => getCurrentWindow().minimize());
}

/** Toggles window maximization.
 *
 * 切换当前窗口的最大化。
 */
export function toggleWindowMaximize(): Promise<void> {
  return withWindowGuard("toggleMaximize", () => getCurrentWindow().toggleMaximize());
}

/** Closes the current window.
 *
 * 关闭当前窗口。
 */
export function closeWindow(): Promise<void> {
  return withWindowGuard("close", () => getCurrentWindow().close());
}

/** Starts dragging the current window.
 *
 * 开始拖动当前窗口。
 */
export function startWindowDragging(): Promise<void> {
  return withWindowGuard("startDragging", () => getCurrentWindow().startDragging());
}

/** Unified guard for window operations.
 *
 * 窗口调用操作的统一管理守卫。
 */
async function withWindowGuard<T>(
  operation: WindowOperation,
  execute: () => Promise<T> | T
): Promise<T | undefined> {
  if (!isTauri()) return; // TBD: 后续接入统一错误模型，按错误类型归因窗口操作失败。

  try {
    return await execute();
  } catch (error) {
    console.error(`[Window] ${operation} failed`, error); // TBD: 后续接入统一错误模型，按错误类型归因窗口操作失败。
  }
}
