// apps/ui/src/hooks/motion/useDockMotion.ts
import { type MotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

import { useSidebarStore } from "@/store";

/** Navigation item motion of the workbench.
 *
 * 工作台的导航项动效。
 */
export function useDockMotion(mouseY: MotionValue<number>) { // TBD
  const side = useSidebarStore((state) => state.side);

  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseY, (value) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
    return value - bounds.y - bounds.height / 2;
  });
  const xOffset = side === "left" ? 16 : -16;
  const targetX = useTransform(distance, [-80, 0, 80], [0, xOffset, 0]);
  const targetScale = useTransform(distance, [-80, 0, 80], [1, 1.15, 1]);
  const springConfig = { stiffness: 800, damping: 35, mass: 0.1 };
  const x = useSpring(targetX, springConfig);
  const scale = useSpring(targetScale, springConfig);

  return { ref, x, scale };
}
