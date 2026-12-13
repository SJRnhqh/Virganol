// apps/ui/src/components/workbench/stage/DevelopingView.tsx
import { props } from "@stylexjs/stylex";
import { Barrel } from "lucide-react";
import { createElement } from "react";

import type { DevelopingViewProps } from "@/types";
import { developingViewStyles } from "@/styles";
import { MODULE_ICONS } from "@/icons";

/** Developing view of the workbench.
 *
 * 工作台的开发中视图。
 */
export const DevelopingView = ({ moduleId }: DevelopingViewProps) => {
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
        <span {...props(developingViewStyles.barrel)}>
          <Barrel height={20} width={20} />
          <span
            {...props(
              developingViewStyles.bubble,
              developingViewStyles.bubbleVariant(5, 3, 0)
            )}
          />
          <span
            {...props(
              developingViewStyles.bubble,
              developingViewStyles.bubbleVariant(9, 3, 0.8)
            )}
          />
          <span
            {...props(
              developingViewStyles.bubble,
              developingViewStyles.bubbleVariant(13, 4, 1.6)
            )}
          />
        </span>
      </p>
    </div>
  );
};
