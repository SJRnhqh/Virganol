// apps/ui/src/types/state/dock.ts
import type { DisclosureState } from "./disclosure";

/** Dock state.
 *
 * 导航坞状态。
 */
export interface DockState extends DisclosureState {
  /** The docking side of the dock.
   *
   * 导航坞的停靠侧。
   */
  dockSide: "left" | "right";
  /** Toggles the docking side.
   *
   * 切换停靠侧。
   */
  toggleDockSide: () => void;
}
