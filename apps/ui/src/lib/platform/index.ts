// apps/ui/src/lib/platform/index.ts
export { isMac, isTahoeOrNewer } from "./mac";
export {
  closeWindow,
  isWindowFullscreen,
  isWindowMaximized,
  minimizeWindow,
  onWindowResized,
  startWindowDragging,
  toggleWindowMaximize,
} from "./window";
export { isWindows } from "./windows";
