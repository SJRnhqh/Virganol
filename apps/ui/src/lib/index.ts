// apps/ui/src/lib/index.ts
export { withCurrentTarget } from "./events";
export {
  closeWindow,
  isMac,
  isTahoeOrNewer,
  isWindowFullscreen,
  isWindowMaximized,
  isWindows,
  minimizeWindow,
  onWindowResized,
  startWindowDragging,
  toggleWindowMaximize,
} from "./platform";
