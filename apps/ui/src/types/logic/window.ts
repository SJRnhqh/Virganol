// apps/ui/src/types/logic/window.ts

/** Window operation.
 *
 * 窗口调用操作。
 */
export type WindowOperation =
  | "isMaximized"
  | "isFullscreen"
  | "onResized"
  | "unlisten onResized"
  | "startDragging"
  | "toggleMaximize"
  | "minimize"
  | "close";
