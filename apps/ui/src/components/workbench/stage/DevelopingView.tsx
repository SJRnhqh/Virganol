// apps/ui/src/components/workbench/stage/DevelopingView.tsx
import { props } from "@stylexjs/stylex";
import { Barrel } from "lucide-react";
import { type AnimationEventHandler, createElement } from "react";

import type { DevelopingViewProps } from "@/types";
import { developingViewStyles } from "@/styles";
import { MODULE_ICONS } from "@/icons";

/** Developing view of the workbench.
 *
 * 工作台的开发中视图。
 */
export const DevelopingView = ({ moduleId }: DevelopingViewProps) => {
  const handleBubbleIteration: AnimationEventHandler<HTMLSpanElement> = (event) => {
    event.currentTarget.style.left = `${5 + Math.random() * 8}px`;
  };

  return (
    <div {...props(developingViewStyles.root)}>
      {createElement(MODULE_ICONS[moduleId], {
        ...props(developingViewStyles.moduleIcon),
        strokeWidth: 1,
      })}

      <p {...props(developingViewStyles.tagline)}>
        "Refining Nectar into specialized Mead...
        <br />
        the brewing takes time."
      </p>

      <span {...props(developingViewStyles.shared, developingViewStyles.barrel)}>
        <Barrel {...props(developingViewStyles.shared)} />
        <span
          {...props(developingViewStyles.bubble)}
          onAnimationIteration={handleBubbleIteration}
        />
      </span>
    </div>
  );
};
