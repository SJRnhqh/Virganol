// apps/ui/src/lib/index.ts
export {
  connectIconVariants,
  phaseIconVariants,
  providerButtonVariants,
  pulseIconVariants,
  refreshButtonVariants,
  rotatingIconVariants,
} from "./animations";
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
export { cn } from "./utils";
