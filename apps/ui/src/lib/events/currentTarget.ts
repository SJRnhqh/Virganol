// apps/ui/src/lib/events/currentTarget.ts
import type { MouseEvent } from "react";

/** Wraps an event action with a current-target guard.
 *
 * 为事件动作附加当前目标约束。
 */
export function withCurrentTarget<T extends HTMLElement>(
  action: (event: MouseEvent<T>) => void
): (event: MouseEvent<T>) => void {
  return (event) => {
    if (event.target === event.currentTarget) {
      action(event);
    }
  };
}
